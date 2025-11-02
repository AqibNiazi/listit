import * as React from "react";
import IconButton from "@mui/joy/IconButton";
import Menu from "@mui/joy/Menu";
import MenuItem from "@mui/joy/MenuItem";

import MenuButton from "@mui/joy/MenuButton";
import Dropdown from "@mui/joy/Dropdown";
import { languageState } from "@store/translationSlice";
import { useSelector } from "react-redux";


export default function PositionedMenu({ buttonContent, items }) {
  const lang = useSelector(languageState);


  return (
    <Dropdown >
      <MenuButton
        slots={{ root: IconButton }}
        slotProps={{ root: { variant: "plain" } }}
      >
        {buttonContent}
      </MenuButton>
      <Menu placement="bottom-end">

        {items.map((item, index) => (
          <MenuItem
            className={`${lang === "ar" ? "flex justify-end" : "justify-start"
              }`}
            key={index}
            variant="soft"
            color="neutral"
            onClick={item.onClick}
          >
            {item.label}
          </MenuItem>


        ))}
      </Menu>
    </Dropdown>
  );
}
