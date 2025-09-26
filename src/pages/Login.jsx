import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { TextField, Button, Box, Typography, Paper, Link } from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import api from "../api/api"; // axios instance

const validationSchema = Yup.object().shape({
  email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const Login = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: yupResolver(validationSchema) });

  //  Fetch users 
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/users");
        setUsers(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUsers();
  }, []);

  // check state users not API call
  // const onSubmit = (data) => {
  //   const user = users.find(
  //     (u) => u.email === data.email && u.password === data.password
  //   );

  //   if (!user) {
  //     toast.error("Invalid email or password");
  //     return;
  //   }

  //   toast.success("Login successful!");
  //   reset();
  //   navigate("/admin");
  // };
  const onSubmit = (data) => {
    const user = users.find(
      (u) => u.email === data.email && u.password === data.password
    );

    if (!user) {
      toast.error("Invalid email or password");
      return;
    }

   
    localStorage.setItem(
      "loginData",
      JSON.stringify({ loggedIn: true, user }) // you can store token too if needed
    );

    toast.success("Login successful!");
    reset();
    navigate("/admin");
  };


  return (
    <Paper sx={{ maxWidth: 400, m: "auto", mt: 10, p: 3, borderRadius: 3 }}>
      <Typography variant="h6" gutterBottom align="center" fontWeight="bold">
        Login
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        <TextField
          label="Email"
          fullWidth
          variant="outlined"
          {...register("email")}
          error={!!errors.email}
          helperText={errors.email?.message}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          variant="outlined"
          {...register("password")}
          error={!!errors.password}
          helperText={errors.password?.message}
        />

        <Button
          variant="contained"
          color="primary"
          type="submit"
          sx={{ borderRadius: 2 }}
        >
          Login
        </Button>

        <Typography variant="body2" align="center" mt={2}>
          Don’t have an account?{" "}
          <Link component={RouterLink} to="/signup" underline="hover">
            Sign up
          </Link>
        </Typography>
      </Box>
    </Paper>
  );
};

export default Login;
