import React, { useState} from 'react'
import { Grid, Paper, TextField, Typography, Button} from '@mui/material'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export const SignupPage = () => {
    const heading = {fontSize:"2.5rem", fontWeight:"600"}
    const paperStyle = {padding:"2rem", margin:"40px auto", borderRadius:"1rem", boxShadow:"10px 10px 10px"}
    const fieldStyle = {display:"flex", marginTop:"1rem"}
    const btnStyle = {marginTop:"1rem", fontSize:"1.2rem", fontWeight:"600", backgroundColor:"green", borderRadius:"0.5rem"}
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPwd] = useState("");
    const navigate = useNavigate();

    const handleSignup=(e)=>{
        e.preventDefault();
        axios.post("http://localhost:1528/signup", {name, email, password})
        .then(result=>{
            if(result.status==201){
                console.log("User created successfully.");
                navigate("/login");
            }
        })
        .catch(err=>{
            if(err.response && err.response.status===400){
                window.alert("Email already exists.")
            }
            else{
                console.log("Error!")
            }
        })
    }
  return (
    <>
        <Grid align="center">
            <Paper style={paperStyle} sx={{width:{
                xs:"80vw",
                sm:"50vw",
                md:"40vw",
                lg:"30vw",
                xl:"20vw",
                }, height:'60vh'}}>
                <Typography style={heading}>Sign Up/Register</Typography>
                <form onSubmit={handleSignup}>
                    <TextField onChange={(e)=>setName(e.target.value)} name='name' required type='text' label='Enter Name' sx={{label: {fontWeight:'700', fontSize:'1.3rem'}}} style={fieldStyle}/>
                    <TextField onChange={(e)=>setEmail(e.target.value)} name='email' required type='email' label='Enter Email' sx={{label: {fontWeight:'700', fontSize:'1.3rem'}}} style={fieldStyle}/>
                    <TextField onChange={(e)=>setPwd(e.target.value)} name='password' required type='password' label='Enter Password' sx={{label: {fontWeight:'700', fontSize:'1.3rem'}}} style={fieldStyle}/><br/>
                    <Button type="submit" variant="contained" style={btnStyle}>Register</Button>
                </form>
            </Paper>
        </Grid>
    </>
  )
}
