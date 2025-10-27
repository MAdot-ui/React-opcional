import React from "react";
import { Character } from "./list.vm";
import { List } from "./list.component";
import { getCharacters, searchCharacters } from "./api/api";
import { mapCharactersToVM } from "./list.mappers";
import { useDebounce } from "../../common/hooks/useDebounce.hook";
import { Alert } from "@mui/material";

export const ListPod: React.FC = () => {
  const [characters, setCharacters] = React.useState<Character[]>([]);
  const [searchText, setSearchText] = React.useState<string>("");
  const [isLoading, setIsLoading] = React.useState(false);
  const [isLoadingMore, setIsLoadingMore] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [currentPage, setCurrentPage] = React.useState(1);
  const [hasMore, setHasMore] = React.useState(true);
  const [isSearching, setIsSearching] = React.useState(false);
  const debouncedSearchText = useDebounce(searchText, 500);

  React.useEffect(() => {
    loadCharacters();
  }, []);

  React.useEffect(() => {
    if (debouncedSearchText.trim() !== "") {
      setIsSearching(true);
      handleSearch(debouncedSearchText);
    } else if (debouncedSearchText.trim() === "" && searchText === "") {
      setIsSearching(false);
      setCurrentPage(1);
      loadCharacters();
    }
  }, [debouncedSearchText]);

  React.useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >=
        document.documentElement.offsetHeight - 1000
      ) {
        if (hasMore && !isLoading && !isLoadingMore && !isSearching) {
          loadMoreCharacters();
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hasMore, isLoading, isLoadingMore, isSearching, currentPage]);

  const loadCharacters = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await getCharacters(1);
      const mappedCharacters = mapCharactersToVM(response.results);
      setCharacters(mappedCharacters);
      setCurrentPage(1);
      setHasMore(response.info.next !== null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load characters"
      );
      setCharacters([]);
    } finally {
      setIsLoading(false);
    }
  };

  const loadMoreCharacters = async () => {
    if (isLoadingMore || isSearching) return;

    setIsLoadingMore(true);
    try {
      const nextPage = currentPage + 1;
      const response = await getCharacters(nextPage);
      const mappedCharacters = mapCharactersToVM(response.results);
      setCharacters((prev) => [...prev, ...mappedCharacters]);
      setCurrentPage(nextPage);
      setHasMore(response.info.next !== null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load more characters"
      );
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleSearch = async (searchQuery: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await searchCharacters(searchQuery);
      const mappedCharacters = mapCharactersToVM(response.results);
      setCharacters(mappedCharacters);
      setHasMore(response.info.next !== null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to search characters"
      );
      setCharacters([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearchChange = (text: string) => {
    setSearchText(text);
    setError(null);
  };

  return (
    <div>
      {error && (
        <Alert severity="error" sx={{ marginBottom: 2 }}>
          {error}
        </Alert>
      )}
      <List
        members={characters}
        searchText={searchText}
        onSearchChange={handleSearchChange}
        isLoading={isLoading}
        isLoadingMore={isLoadingMore}
      />
    </div>
  );
};
