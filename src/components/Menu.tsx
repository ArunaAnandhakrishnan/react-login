import * as React from "react";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";

const menuItems: Array<"Products" | "Users"> = ["Products", "Users"];

interface MenuProps {
  active: "Products" | "Users";
  onChange: (item: "Products" | "Users") => void;
}

const Menu: React.FC<MenuProps> = ({ active, onChange }) => {
  return (
    <List>
      {menuItems.map((item) => (
        <ListItem key={item} disablePadding>
          <ListItemButton
            selected={active === item}
            onClick={() => onChange(item)}
          >
            <ListItemText primary={item} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
};

export default Menu;
