import React, { useState } from "react";
import { Grid, Paper, TextField, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export const LoginPage = () => {
  const heading = { fontSize: "2.5rem", fontWeight: "600", margin: "10px" };
  const paperStyle = {
    padding: "0.5rem",
    margin: "40px auto",
    borderRadius: "1rem",
    boxShadow: "10px 10px 10px",
  };
  const fieldStyle = { margin: "6px" };
  const btnStyle = {
    marginTop: "1rem",
    fontSize: "1.2rem",
    fontWeight: "600",
    backgroundColor: "green",
    borderRadius: "0.5rem",
  };
  const [email, setEmail] = useState("");
  const [password, setPwd] = useState("");
  const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:1528/login", { email, password })
      .then((result) => {
        if (result.data === "Success") {
          navigate("/home");
        } else {
          alert("Login failed! User does not exist.");
        }
      })
      .catch((err) => console.log(err));
  };
  return (
    <>
      <Grid align="center">
        <Paper
          style={paperStyle}
          sx={{
            width: {
              xs: "80vw",
              sm: "50vw",
              md: "40vw",
              lg: "30vw",
              xl: "20vw",
            },
            height: "60vh",
          }}
        >
          <Typography style={heading}>Login</Typography>
          <form onSubmit={handleLogin}>
            <TextField
              onChange={(e) => setEmail(e.target.value)}
              name="email"
              type="email"
              label="Enter Email"
              sx={{ label: { fontWeight: "700", fontSize: "1.3rem" } }}
              style={fieldStyle}
            />
            <TextField
              onChange={(e) => setPwd(e.target.value)}
              name="password"
              type="password"
              label="Enter Password"
              sx={{ label: { fontWeight: "700", fontSize: "1.3rem" } }}
              style={fieldStyle}
            />
            <br />
            <Button type="submit" variant="contained" style={btnStyle}>
              Login
            </Button>
          </form>
        </Paper>
      </Grid>
    </>
  );
};
