import React from "react";
import { Link } from "react-router-dom";
import { Button, Box, Typography, Avatar, Paper } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { CharacterDetail } from "./detail.vm";

interface Props {
  character: CharacterDetail;
}

export const Detail: React.FC<Props> = (props) => {
  const { character } = props;

  return (
    <Box sx={{ padding: 3 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        component={Link}
        to="/list"
        variant="outlined"
        sx={{ marginBottom: 3 }}
      >
        Back to List
      </Button>

      <Typography variant="h4" component="h1" sx={{ marginBottom: 3 }}>
        Character Details
      </Typography>

      <Paper elevation={2} sx={{ padding: 3, marginBottom: 3 }}>
        <Box display="flex" alignItems="center" gap={3}>
          <Avatar
            src={character.image}
            alt={character.name}
            sx={{ width: 150, height: 150 }}
            variant="rounded"
          />
          <Box>
            <Typography variant="h5" component="h2">
              {character.name}
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              {character.species}
            </Typography>
          </Box>
        </Box>
      </Paper>

      <Paper elevation={2} sx={{ padding: 3 }}>
        <Box display="grid" gridTemplateColumns="repeat(2, 1fr)" gap={2}>
          <Box>
            <Typography variant="body2" color="text.secondary">
              ID
            </Typography>
            <Typography variant="body1">{character.id}</Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary">
              Status
            </Typography>
            <Typography variant="body1">{character.status}</Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary">
              Species
            </Typography>
            <Typography variant="body1">{character.species}</Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary">
              Type
            </Typography>
            <Typography variant="body1">{character.type || "N/A"}</Typography>
          </Box>
          <Box>
            <Typography variant="body2" color="text.secondary">
              Gender
            </Typography>
            <Typography variant="body1">{character.gender}</Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};
