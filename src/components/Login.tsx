import { Paper, Typography, TextField, Button } from "@mui/material";
import { JSX, useState } from "react";
import * as React from "react";

interface LoginProps {
  onLogin: (username: string) => void;
}

const Login = ({ onLogin }: LoginProps): JSX.Element => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    // Hardcoded credentials
    const validEmail = "admin@test.com";
    const validPassword = "admin123";

    if (email === validEmail && password === validPassword) {
      onLogin(email); // Pass email as username to App
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 100 }}>
      <Paper style={{ padding: 30, width: 300 }}>
        <Typography variant="h5" align="center" style={{ marginBottom: 20 }}>
          Login
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Email"
            variant="outlined"
            fullWidth
            size="small"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ marginBottom: 15 }}
          />
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            size="small"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ marginBottom: 20 }}
          />
          {error && (
            <Typography color="error" style={{ marginBottom: 10 }}>
              {error}
            </Typography>
          )}
          <Button type="submit" variant="contained" color="primary" fullWidth>
            LOGIN
          </Button>
        </form>
      </Paper>
    </div>
  );
};

export default Login;
