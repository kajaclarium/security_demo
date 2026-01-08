import "../css/pages.css";
import "../css/login.css";
import { useActionState, useState } from "react";
import {
  TextField,
  Box,
  Tab,
  Button,
  Paper,
  Typography,
  Stack,
} from "@mui/material";
import { TabContext, TabList, TabPanel } from "@mui/lab";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const Login = ( {isLogin, setLogin ,setAccountName}) => {
  const [value, setValue] = useState("1");
  const navigate = useNavigate();
  const { login: authLogin } = useAuth(); 

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  async function handleSubmit(previousState,formData){

    const uname = formData.get("uname");
    const upass = formData.get("upass");

    try {
      const response = await fetch("http://localhost:8080/api/home", {
        method: "GET",
        headers: {
          Authorization: "Basic " + btoa(formData.get("uname") + ":" + formData.get("upass"))
        },
        credentials: "include"
      });


      if (response.ok) { 
        authLogin(uname,upass);
        setLogin(true);
        setAccountName(uname);
        alert("login successfull");
        navigate("/products");     
       return "Login success!";
      } else {
        return "Invalid Crendentials"
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  async function handleRegister(previousState,data){

    try {
      const response = await fetch("http://localhost:8080/api/adduser", {
        method: "POST",
        body:JSON.stringify({
          id:4,
          username: data.get("username"),  
          password: data.get("password"),
          role: "USER"
        }),
        headers: {
          Authorization: "Basic " + btoa("admin" + ":" + "admin1234"),
          "Content-Type": "application/json" 
        }
      });


      if (response.ok) {
       alert("Registration Successful")
       navigate("/login");
      } else {
        alert("Registration Failed");
        navigate("/login");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };
  
  
  const [state,loginsubmit,isPending] = useActionState(handleSubmit,"Login");

  const [states,registersubmit,isPendings] = useActionState(handleRegister,"Register");

  return (
    <Box
      className="page-container"
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "80vh",
        backgroundColor: "#f9f9f9",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          width: 400,
          borderRadius: 3,
          textAlign: "center",
        }}
      >
        <Typography variant="h4" gutterBottom>
          Welcome
        </Typography>

        <TabContext value={value}>
          {/* Tabs */}
          <Box
            sx={{
              borderBottom: 1,
              borderColor: "divider",
              display: "flex",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <TabList onChange={handleChange} aria-label="auth tabs">
              <Tab label="Sign In" value="1" />
              <Tab label="Sign Up" value="2" />
            </TabList>
          </Box>

          <TabPanel className="login-form" value="1">
            {/* <Stack className="input-field" spacing={2}> */}
              <h2>{isPending?"Loading...":state}</h2>
              <form action={loginsubmit}>
                
              <TextField 
                fullWidth
                label="User Name"
                type="text"
                // variant="outlined"
                name="uname"
                sx = {{
                  mb: 2,
                  pt:1
                }}
                required
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                variant="outlined"
               name="upass" 
               sx = {{
                mb: 2,
                pt:1
              }}
               required
              />
              <Button variant="contained" type="submit"   size="large" fullWidth>
                Sign In
              </Button>
              </form>
            {/* </Stack> */}
          </TabPanel>

          <TabPanel value="2">
            <Stack spacing={2}>
              <form action={registersubmit}>
              <TextField
                fullWidth
                label="Username"
                type="text"
                name="username"
                variant="outlined"
                sx = {{ mb: 2,
                pt:1}}
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                name="password"
                variant="outlined"
                sx = {{ mb: 2,
                  pt:1}}
              />
              <TextField
                fullWidth
                label="Confirm Password"
                type="password"
                variant="outlined"
                sx = {{ mb: 2,
                  pt:1}}
              />
              <Button variant="contained" type="submit" color="success" size="large" fullWidth>
                Create Account
              </Button>
              </form>
            </Stack>
          </TabPanel>
        </TabContext>
      </Paper>
    </Box>
  );
};

export default Login;
