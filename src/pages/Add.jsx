import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  MenuItem,
} from "@mui/material";
import { toast } from "sonner";
import api from "../api/api"; 

const validationSchema = Yup.object().shape({
  name: Yup.string()
    .required("Product name is required")
    .min(3, "Product name must be at least 3 characters"),
  price: Yup.number()
    .typeError("Price must be a number")
    .positive("Price must be a valid positive number")
    .required("Price is required"),
  image: Yup.string()
    .required("Image URL is required")
    .matches(
      /^https?:\/\/.+\.(jpg|jpeg|png|webp|gif)$/i,
      "Enter a valid image URL"
    ),
  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters"),
  category: Yup.string().required("Category is required"),
});

const Add = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(validationSchema),
  });

  const onSubmit = async (data) => {
    try {
      await api.post("/products", data); // store product in db.json
      toast.success("Product added successfully!");
      reset();
    } catch (error) {
      console.error(error);
      toast.error("Failed to add product. Try again!");
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 450, mx: "auto", mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Add Product
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        sx={{ display: "flex", flexDirection: "column", gap: 2 }}
      >
        <TextField
          label="Product Name"
          fullWidth
          {...register("name")}
          error={!!errors.name}
          helperText={errors.name?.message}
        />

        <TextField
          label="Price"
          fullWidth
          {...register("price")}
          error={!!errors.price}
          helperText={errors.price?.message}
        />

        <TextField
          label="Image URL"
          fullWidth
          {...register("image")}
          error={!!errors.image}
          helperText={errors.image?.message}
        />

        <TextField
          label="Description"
          multiline
          rows={3}
          fullWidth
          {...register("description")}
          error={!!errors.description}
          helperText={errors.description?.message}
        />

        <TextField
          label="Category"
          select
          fullWidth
          {...register("category")}
          error={!!errors.category}
          helperText={errors.category?.message}
        >
          <MenuItem value="Electronics">Electronics</MenuItem>
          <MenuItem value="Clothing">Clothing</MenuItem>
          <MenuItem value="Home Appliances">Home Appliances</MenuItem>
          <MenuItem value="Books">Books</MenuItem>
          <MenuItem value="Vehicles">Vehicles</MenuItem>
          <MenuItem value="Other">Other</MenuItem>
        </TextField>

        <Button type="submit" variant="contained" fullWidth>
          Add Product
        </Button>
      </Box>
    </Paper>
  );
};

export default Add;
