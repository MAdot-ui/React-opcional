import React from "react";
import { useParams } from "react-router-dom";
import { Detail } from "./detail.component";
import { CharacterDetail } from "./detail.vm";
import { getCharacterDetail } from "./api/api";
import { mapCharacterDetailToVM } from "./detail.mappers";
import { CircularProgress, Alert, Box } from "@mui/material";

interface Props {
  login: string;
}

export const DetailPod: React.FC<Props> = (props) => {
  const { login } = props;
  const [character, setCharacter] = React.useState<CharacterDetail>();
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    setIsLoading(true);
    setError(null);

    getCharacterDetail(login)
      .then(mapCharacterDetailToVM)
      .then(setCharacter)
      .catch((err) => {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to load character details"
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [login]);

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="400px"
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box padding={3}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return character && <Detail character={character} />;
};
