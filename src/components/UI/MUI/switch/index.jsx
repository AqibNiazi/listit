import * as React from "react";
import { alpha, styled } from "@mui/material/styles";

import Switch from "@mui/material/Switch";

const YellowishSwitch = styled(Switch)(({ theme }) => ({
  "& .MuiSwitch-switchBase.Mui-checked": {
    color: "#A2B615",
    "&:hover": {
      backgroundColor: alpha("#A2B615", theme.palette.action.hoverOpacity),
    },
  },
  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
    backgroundColor: "#A2B615",
  },
}));

const label = { inputProps: { "aria-label": "yellowish Switch" } };

export default function BasicSwitch({ checked, onChange, name }) {
  return (
    <YellowishSwitch
      {...label}
      checked={checked}
      onChange={onChange}
      name={name}
    />
  );
}
