import React from "react";
import { TextField, CircularProgress } from "@mui/material";

interface Props {
  searchText: string;
  onSearchChange: (text: string) => void;
  isLoading: boolean;
}

export const Search: React.FC<Props> = ({
  searchText,
  onSearchChange,
  isLoading,
}) => (
  <div
    style={{
      marginBottom: "16px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    }}
  >
    <TextField
      label="Search characters"
      variant="outlined"
      value={searchText}
      onChange={(e) => onSearchChange(e.target.value)}
      disabled={isLoading}
      sx={{ width: 300 }}
    />
    {isLoading && <CircularProgress size={24} />}
  </div>
);
