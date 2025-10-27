import React from "react";
import * as vm from "./list.vm";
import { Member, TableHeader, Search } from "./components";
import { CircularProgress, Box, Table, TableBody } from "@mui/material";

interface Props {
  members: vm.Character[];
  searchText: string;
  onSearchChange: (text: string) => void;
  isLoading: boolean;
  isLoadingMore: boolean;
}

export const List: React.FC<Props> = (props) => {
  const { members, searchText, onSearchChange, isLoading, isLoadingMore } =
    props;

  return (
    <div>
      <Search
        searchText={searchText}
        onSearchChange={onSearchChange}
        isLoading={isLoading}
      />
      <Table>
        <TableHeader />
        <TableBody>
          {members.map((member) => (
            <Member key={member.id} data={member} />
          ))}
        </TableBody>
      </Table>
      {isLoadingMore && (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          padding={2}
        >
          <CircularProgress />
          <span style={{ marginLeft: "8px" }}>Loading more characters...</span>
        </Box>
      )}
    </div>
  );
};
