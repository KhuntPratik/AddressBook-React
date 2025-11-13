import React, { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Card,
  CardContent,
  Avatar,
  IconButton,
  Snackbar,
  Alert,
  Chip,
  LinearProgress,
  Paper,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Logout as LogoutIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
} from "@mui/icons-material";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "https://67be8867b2320ee050106cf7.mockapi.io/student";

function Dashboard() {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [open, setOpen] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null, name: "" });
  const [form, setForm] = useState({ name: "", img: "" });
  const [editRow, setEditRow] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [alert, setAlert] = useState({ open: false, message: "", severity: "success" });

  const showAlert = (message, severity = "success") => {
    setAlert({ open: true, message, severity });
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await axios.get(API_URL);
      setRows(res.data);
    } catch {
      showAlert("Failed to fetch data", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async () => {
    if (!form.name) {
      showAlert("Please fill in all fields", "error");
      return;
    }

    setSaveLoading(true);
    try {
      const validImg =
        form.img && form.img.startsWith("http")
          ? form.img
          : `https://i.pravatar.cc/150?u=}`;

      const payload = { ...form, img: validImg };

      if (editRow) {
        const res = await axios.put(`${API_URL}/${editRow.id}`, payload);
        setRows((prev) => prev.map((r) => (r.id === res.data.id ? res.data : r)));
        showAlert("User updated successfully!");
      } else {
        const res = await axios.post(API_URL, payload);
        setRows((prev) => [...prev, res.data]);
        showAlert("User added successfully!");
      }
      handleClose();
    } catch {
      showAlert("Failed to save user", "error");
    } finally {
      setSaveLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setDeleteLoading(true);
    try {
      await axios.delete(`${API_URL}/${id}`);
      setRows((prev) => prev.filter((r) => r.id !== id));
      showAlert("User deleted successfully!");
      setDeleteDialog({ open: false, id: null, name: "" });
    } catch {
      showAlert("Failed to delete user", "error");
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleOpen = (row = null) => {
    setEditRow(row);
    setForm(row ? row : { name: "", img: "" });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditRow(null);
    setForm({ name: "",  img: "" });
  };

  const columns = [
    {
      field: "img",
      headerName: "Profile",
      width: 90,
      renderCell: (params) => (
        <Avatar
          alt={params.row.name}
          src={
            params.row.img && params.row.img.startsWith("http")
              ? params.row.img
              : "https://via.placeholder.com/100?text=User"
          }
          sx={{ border: "2px solid #e0e0e0" }}
        />
      ),
    },
    { field: "name", headerName: "Full Name", width: 200 },
    {
      field: "status",
      headerName: "Status",
      width: 130,
      renderCell: () => <Chip label="Active" color="success" size="small" />,
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 150,
      renderCell: (params) => (
        <Box display="flex" gap={1}>
          <IconButton
            size="small"
            onClick={() => handleOpen(params.row)}
            sx={{
              bgcolor: "#2196f3",
              color: "white",
              "&:hover": { bgcolor: "#1976d2" },
            }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            onClick={() =>
              setDeleteDialog({ open: true, id: params.row.id, name: params.row.name })
            }
            sx={{
              bgcolor: "#f44336",
              color: "white",
              "&:hover": { bgcolor: "#d32f2f" },
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>
      ),
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        p: 2,
      }}
    >
      {/* Top Bar */}
      <AppBar
        position="static"
        sx={{
          background: "linear-gradient(135deg, #673ab7, #512da8)",
          borderRadius: 2,
          mb: 3,
        }}
      >
        <Toolbar>
          <DashboardIcon sx={{ mr: 1 }} />
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            Admin Dashboard
          </Typography>
          <Button
            color="inherit"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
            sx={{ textTransform: "none" }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* Stat Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {[
        ].map((stat, i) => (
          <Grid item xs={12} sm={6} md={3} key={i}>
            <Card
              sx={{
                backdropFilter: "blur(8px)",
                borderRadius: 4,
                p: 2,
                color: "white",
                background: `linear-gradient(135deg, ${stat.color}, #00000030)`,
                boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
              }}
            >
              <CardContent>
                <Typography variant="h4" fontWeight="bold">
                  {stat.value}
                </Typography>
                <Typography>{stat.label}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* User Table */}
      <Paper
        sx={{
          p: 3,
          borderRadius: 4,
          background: "rgba(255,255,255,0.8)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
          backdropFilter: "blur(8px)",
        }}
      >
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h5" fontWeight="600">
            User Management
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpen()}
            sx={{
              background: "linear-gradient(135deg, #673ab7, #512da8)",
              borderRadius: 3,
              px: 3,
              py: 1,
              fontWeight: 600,
              textTransform: "none",
            }}
          >
            Add User
          </Button>
        </Box>

        <DataGrid
          rows={rows}
          columns={columns}
          pageSize={7}
          loading={loading}
          disableRowSelectionOnClick
          sx={{
            border: "none",
            "& .MuiDataGrid-columnHeaders": {
              backgroundColor: "#ede7f6",
              fontWeight: "600",
            },
            "& .MuiDataGrid-row:hover": {
              backgroundColor: "#f3e5f5",
            },
          }}
        />
      </Paper>

      {/* Add/Edit Dialog */}
      <Dialog open={open} onClose={handleClose} PaperProps={{ sx: { borderRadius: 4 } }}>
        <DialogTitle
          sx={{
            background: "linear-gradient(135deg, #673ab7, #512da8)",
            color: "white",
            fontWeight: 600,
          }}
        >
          {editRow ? "Edit User" : "Add New User"}
        </DialogTitle>
        <DialogContent sx={{ p: 3 }}>
          <TextField
            label="Full Name"
            fullWidth
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            sx={{ mb: 2 }}
          />
          
          <TextField
            label="Profile Image URL"
            fullWidth
            value={form.img}
            onChange={(e) => setForm({ ...form, img: e.target.value })}
          />
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleClose} variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            variant="contained"
            disabled={saveLoading}
            sx={{ background: "linear-gradient(135deg, #673ab7, #512da8)" }}
          >
            {saveLoading ? "Saving..." : editRow ? "Update" : "Add"}
          </Button>
        </DialogActions>
        {saveLoading && <LinearProgress />}
      </Dialog>

      {/* Delete Dialog */}
      <Dialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false })}
        PaperProps={{ sx: { borderRadius: 4 } }}
      >
        <DialogTitle sx={{ color: "error.main", fontWeight: 600 }}>
          Confirm Deletion
        </DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete <b>{deleteDialog.name}</b>?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setDeleteDialog({ open: false })} variant="outlined">
            Cancel
          </Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => handleDelete(deleteDialog.id)}
            disabled={deleteLoading}
          >
            {deleteLoading ? "Deleting..." : "Delete"}
          </Button>
        </DialogActions>
        {deleteLoading && <LinearProgress color="error" />}
      </Dialog>

      {/* Alerts */}
      <Snackbar
        open={alert.open}
        autoHideDuration={4000}
        onClose={() => setAlert({ ...alert, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          severity={alert.severity}
          sx={{ borderRadius: 3 }}
          onClose={() => setAlert({ ...alert, open: false })}
        >
          {alert.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Dashboard;
