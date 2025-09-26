import React from "react";
import {Drawer,List, ListItem,ListItemText,ListItemIcon,} from "@mui/material";
import ListIcon from "@mui/icons-material/List";
import AddIcon from "@mui/icons-material/Add";
import { Link } from "react-router-dom";

const Sidebar = ({ open, toggleSidebar }) => {
  return (
    <Drawer open={open} onClose={toggleSidebar}>
      <List sx={{ width: 200 }}>
        <ListItem
          button
          component={Link}
          to="/admin/list"
          onClick={toggleSidebar}
        >
          <ListItemIcon>
            <ListIcon />
          </ListItemIcon>
          <ListItemText primary="Product List" />
        </ListItem>
        <ListItem
          button
          component={Link}
          to="/admin/add"
          onClick={toggleSidebar}
        >
          <ListItemIcon>
            <AddIcon />
          </ListItemIcon>
          <ListItemText primary="Add Product" />
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;
