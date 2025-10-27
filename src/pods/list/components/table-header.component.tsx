import React from "react";
import { TableHead, TableRow, TableCell } from "@mui/material";

export const TableHeader: React.FC = () => (
  <TableHead>
    <TableRow>
      <TableCell style={{ fontWeight: "bold" }}>Avatar</TableCell>
      <TableCell style={{ fontWeight: "bold" }}>Name</TableCell>
    </TableRow>
  </TableHead>
);
