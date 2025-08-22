import React from 'react'
import {AppBar, Typography, Toolbar, Button} from "@mui/material"
import { Link } from 'react-router-dom'
import { LogoutPage } from './LogoutPage'

export const Navbar = () => {
  const button = {marginRight:"20px", fontSize:"1.2rem", fontWeight:"600", borderRadius:"0.5rem", padding:"0.3 rem 1.4rem"}
  return (
    <>
        <AppBar position='static'>
            <Toolbar>
                <Typography variant="h6" sx={{ flexGrow: 1}}>MERN Stack Project</Typography>
                <Button style={button} color='success' variant='contained' to="/login" component={Link}>Login</Button>
                <Button style={button} color='warning' variant='contained' to="/signup" component={Link}>Signup</Button>
                <LogoutPage/>
            </Toolbar>
        </AppBar>
    </>
  )
}
