import React from "react";
import { List, ListItem, ListItemText } from "@material-ui/core";

const menuItems: Array<"Products" | "Users"> = ["Products", "Users"];

interface MenuProps {
  active: "Products" | "Users";
  onChange: (item: "Products" | "Users") => void;
}

const Menu: React.FC<MenuProps> = ({ active, onChange }) => {
  return (
    <List>
      {menuItems.map((item) => (
        <ListItem
          key={item}
          button
          selected={active === item}
          onClick={() => onChange(item)}
        >
          <ListItemText primary={item} />
        </ListItem>
      ))}
    </List>
  );
};

export default Menu;
