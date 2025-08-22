import { Button } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'
export const LogoutPage = () => {
  const button = {marginRight:"20px", fontSize:"1.2rem", fontWeight:"600", borderRadius:"0.5rem", padding:"0.3 rem 1.4rem"}
  return (
    <Button style={button} color='error' variant='contained' to="/login" component={Link}>Logout</Button>
  )
}
