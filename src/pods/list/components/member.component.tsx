import React from "react";
import { Link } from "react-router-dom";
import { TableRow, TableCell } from "@mui/material";
import * as vm from "../list.vm";
import { routes } from "../../../router";

interface Props {
  data: vm.Character;
}

export const Member: React.FC<Props> = (props) => {
  const { data } = props;

  return (
    <TableRow hover>
      <TableCell style={{ width: "100px" }}>
        <img
          src={data.image}
          alt={data.name}
          style={{
            width: "100px",
            height: "100px",
            objectFit: "cover",
            borderRadius: "4px",
          }}
        />
      </TableCell>
      <TableCell>
        <Link
          to={routes.detail(data.id.toString())}
          style={{ textDecoration: "none", color: "inherit", display: "block" }}
        >
          {data.name}
        </Link>
      </TableCell>
    </TableRow>
  );
};
