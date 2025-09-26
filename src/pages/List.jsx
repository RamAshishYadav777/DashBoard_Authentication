
import React, { useEffect, useState } from "react";
import api from "../api/api";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  Paper,
  Box,
  Button,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
} from "@mui/material";

const List = () => {
  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);

  // Fetch Products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products");
        setProducts(res.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchProducts();
  }, []);

  // Handle Delete
  const handleDelete = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      console.error("Delete failed", error);
    }
  };

  // Handle Edit Open
  const handleEdit = (product) => {
    setCurrentProduct(product);
    setOpen(true);
  };

  // Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCurrentProduct((prev) => ({ ...prev, [name]: value }));
  };

  // Save Edited Product
  const handleSave = async () => {
    try {
      await api.put(`/products/${currentProduct.id}`, currentProduct);
      setProducts((prev) =>
        prev.map((p) => (p.id === currentProduct.id ? currentProduct : p))
      );
      setOpen(false);
    } catch (error) {
      console.error("Update failed", error);
    }
  };

  return (
    <Paper sx={{ p: 3, m: 3 }}>
      <Typography variant="h5" gutterBottom>
        Product List
      </Typography>

      <Grid container spacing={2}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
            <Card
              sx={{
                height: 400,
                display: "flex",
                flexDirection: "column",
                borderRadius: 2,
                boxShadow: 2,
                transition: "0.3s",
                "&:hover": { boxShadow: 6, transform: "scale(1.02)" },
              }}
            >
              {/* Product Image */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: 180,
                  bgcolor: "#f9f9f9",
                }}
              >
                <CardMedia
                  component="img"
                  image={product.image}
                  alt={product.name}
                  sx={{
                    maxHeight: 160,
                    maxWidth: "90%",
                    objectFit: "contain",
                  }}
                />
              </Box>

              {/* Product Info */}
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="subtitle1" fontWeight="bold" noWrap>
                  {product.name}
                </Typography>

                <Typography variant="body2" color="text.secondary">
                  {product.category}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    minHeight: "50px",
                    my: 0.5,
                  }}
                >
                  {product.description}
                </Typography>

                <Typography
                  variant="subtitle1"
                  fontWeight="bold"
                  color="primary"
                >
                  ₹ {product.price}
                </Typography>
              </CardContent>

              {/* Action Buttons */}
              <Stack
                direction="row"
                spacing={1}
                sx={{ p: 1, justifyContent: "center" }}
              >
                <Button
                  variant="outlined"
                  color="primary"
                  size="small"
                  onClick={() => handleEdit(product)}
                >
                  Edit
                </Button>
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={() => handleDelete(product.id)}
                >
                  Delete
                </Button>
              </Stack>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Edit  */}
      {currentProduct && (
        <Dialog
          open={open}
          onClose={() => setOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Edit Product</DialogTitle>
          <DialogContent dividers>
            <TextField
              margin="dense"
              label="Name"
              name="name"
              value={currentProduct.name || ""}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              margin="dense"
              label="Category"
              name="category"
              value={currentProduct.category || ""}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              margin="dense"
              label="Description"
              name="description"
              value={currentProduct.description || ""}
              onChange={handleChange}
              fullWidth
              multiline
              rows={3}
            />
            <TextField
              margin="dense"
              label="Price"
              name="price"
              type="number"
              value={currentProduct.price || ""}
              onChange={handleChange}
              fullWidth
            />
            <TextField
              margin="dense"
              label="Image URL"
              name="image"
              value={currentProduct.image || ""}
              onChange={handleChange}
              fullWidth
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)} color="secondary">
              Cancel
            </Button>
            <Button onClick={handleSave} color="primary" variant="contained">
              Save
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </Paper>
  );
};

export default List;






