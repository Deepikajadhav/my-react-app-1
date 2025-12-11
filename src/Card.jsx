import { flexDirection } from "@mui/system";
import { Box } from "@mui/material";
import React from "react";

export default function Card({name,flag}) {

    if (!flag || !name) return null;
return(
<div
      className="Card"
      style={{
        height: "220px",
        width: "260px",
        padding: "10px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        border: "1px solid grey",
        borderRadius: "8px"
      }}
    > 
    <img src={flag} style={{  width: "200px", height: "200px",
    objectFit: "cover",
    borderRadius: "4px"}}
     alt={'Flag of ${name}'} />
      <h4>{name}</h4>  
    </div> 
);

};

