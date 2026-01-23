import React, { JSX, useState } from "react";
import Login from "./components/Login";
import Menu from "./components/Menu";
import ProductList from "./components/ProductList";
import UserList from "./components/UserList";
import { AppBar, Toolbar, Button } from "@mui/material";

const App = (): JSX.Element => {
  const [username, setUsername] = useState<string | null>(null);
  const [activeMenu, setActiveMenu] = useState<"Products" | "Users">("Products");

  const handleLogin = (user: string) => {
    setUsername(user);
  };

  const handleLogout = () => {
    setUsername(null);
  };

  if (!username) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div>
      <AppBar position="static">
        <Toolbar>
          <Button style={{ marginLeft: "auto" }} color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <div style={{ display: "flex", height: "calc(100vh - 64px)" }}>
        <div style={{ width: 200, borderRight: "1px solid #ccc" }}>
         <Menu active={activeMenu} onChange={setActiveMenu} />
        </div>

        <div style={{ flex: 1, padding: 20 }}>
          {activeMenu === "Products" ? <ProductList /> : <UserList />}
        </div>
      </div>
    </div>
  );
};

export default App;
