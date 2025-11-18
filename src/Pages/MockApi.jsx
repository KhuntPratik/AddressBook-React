import React, { useEffect, useState } from "react";
import {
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
  alpha,
  useTheme,
} from "@mui/material";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  School as SchoolIcon,
} from "@mui/icons-material";
import { DataGrid } from "@mui/x-data-grid";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = "https://67be8867b2320ee050106cf7.mockapi.io/student";

function MockApi() {
  const navigate = useNavigate();
  const theme = useTheme();
  const [rows, setRows] = useState([]);
  const [open, setOpen] = useState(false);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null, name: "" });
  const [form, setForm] = useState({ name: "", enrollmentNumber: "" });
  const [editRow, setEditRow] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [alert, setAlert] = useState({ open: false, message: "", severity: "success" });

  const showAlert = (message, severity = "success") => {
    setAlert({ open: true, message, severity });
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
    if (!form.name || !form.enrollmentNumber) {
      showAlert("Please fill in all fields", "error");
      return;
    }

    // Validate enrollment number format (you can customize this)
    if (!/^[A-Z0-9]{8,12}$/.test(form.enrollmentNumber)) {
      showAlert("Please enter a valid enrollment number (8-12 alphanumeric characters)", "error");
      return;
    }

    setSaveLoading(true);
    try {
      const payload = { 
        ...form,
        img: `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format&${Math.random()}`
      };

      if (editRow) {
        const res = await axios.put(`${API_URL}/${editRow.id}`, payload);
        setRows((prev) => prev.map((r) => (r.id === res.data.id ? res.data : r)));
        showAlert("Student updated successfully!");
      } else {
        const res = await axios.post(API_URL, payload);
        setRows((prev) => [...prev, res.data]);
        showAlert("Student added successfully!");
      }
      handleClose();
    } catch {
      showAlert("Failed to save student", "error");
    } finally {
      setSaveLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setDeleteLoading(true);
    try {
      await axios.delete(`${API_URL}/${id}`);
      setRows((prev) => prev.filter((r) => r.id !== id));
      showAlert("Student deleted successfully!");
      setDeleteDialog({ open: false, id: null, name: "" });
    } catch {
      showAlert("Failed to delete student", "error");
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleOpen = (row = null) => {
    setEditRow(row);
    setForm(row ? { name: row.name, enrollmentNumber: row.enrollmentNumber || "" } : { name: "", enrollmentNumber: "" });
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditRow(null);
    setForm({ name: "", enrollmentNumber: "" });
  };

  const columns = [
    {
      field: "img",
      headerName: "Profile",
      width: 100,
      renderCell: (params) => (
        <Avatar
          alt={params.row.name}
          src={
            params.row.img && params.row.img.startsWith("http")
              ? params.row.img
              : "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format"
          }
          sx={{ 
            width: 48, 
            height: 48, 
            border: `3px solid ${theme.palette.primary.main}`,
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
          }}
        />
      ),
    },
    { 
      field: "name", 
      headerName: "Full Name", 
      width: 200,
      renderCell: (params) => (
        <Typography variant="body1" fontWeight="600">
          {params.row.name}
        </Typography>
      )
    },
    { 
      field: "enrollmentNumber", 
      headerName: "Enrollment No.", 
      width: 180,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" fontWeight="600" color="primary">
            {params.row.enrollmentNumber || "N/A"}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Student ID
          </Typography>
        </Box>
      )
    },
    {
      field: "status",
      headerName: "Status",
      width: 120,
      renderCell: () => (
        <Chip 
          label="Active" 
          color="success" 
          size="small"
          variant="outlined"
          sx={{ 
            fontWeight: 600,
            borderWidth: 2
          }}
        />
      ),
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      renderCell: (params) => (
        <Box display="flex" gap={1}>
          <IconButton
            size="small"
            onClick={() => handleOpen(params.row)}
            sx={{
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              color: theme.palette.primary.main,
              "&:hover": { 
                bgcolor: theme.palette.primary.main,
                color: "white",
                transform: "scale(1.1)"
              },
              transition: "all 0.2s ease",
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
              bgcolor: alpha(theme.palette.error.main, 0.1),
              color: theme.palette.error.main,
              "&:hover": { 
                bgcolor: theme.palette.error.main,
                color: "white",
                transform: "scale(1.1)"
              },
              transition: "all 0.2s ease",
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
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        p: 3,
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "radial-gradient(circle at top right, rgba(120,119,198,0.3), transparent 50%)",
        }
      }}
    >
      {/* Header Section */}
      <Box sx={{ mb: 4, textAlign: "center" }}>
        <Typography 
          variant="h3" 
          fontWeight="800" 
          sx={{ 
            color: "white", 
            mb: 1,
            textShadow: "0 4px 12px rgba(0,0,0,0.2)",
            background: "linear-gradient(45deg, #fff 30%, #f0f0f0 90%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          Student Management
        </Typography>
        <Typography variant="h6" sx={{ color: "rgba(255,255,255,0.8)" }}>
          Manage student records efficiently
        </Typography>
      </Box>

      {/* Main Content Card */}
      <Paper
        sx={{
          p: 4,
          borderRadius: 4,
          background: "rgba(255,255,255,0.95)",
          backdropFilter: "blur(20px)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
          border: "1px solid rgba(255,255,255,0.3)",
          maxWidth: 1200,
          mx: "auto",
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: "linear-gradient(90deg, #667eea, #764ba2)",
          }
        }}
      >
        {/* Action Bar */}
        <Box 
          sx={{ 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center", 
            mb: 3,
            p: 2,
            background: "linear-gradient(90deg, rgba(102,126,234,0.05), rgba(118,75,162,0.05))",
            borderRadius: 3,
            border: "1px solid rgba(102,126,234,0.1)"
          }}
        >
          <Box>
            <Typography variant="h6" fontWeight="700" color="primary">
              Student Records
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {rows.length} students in database
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpen()}
            sx={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              borderRadius: 3,
              px: 4,
              py: 1.2,
              fontWeight: 700,
              textTransform: "none",
              fontSize: "1rem",
              boxShadow: "0 8px 24px rgba(102,126,234,0.4)",
              "&:hover": {
                boxShadow: "0 12px 32px rgba(102,126,234,0.5)",
                transform: "translateY(-2px)",
              },
              transition: "all 0.3s ease",
            }}
          >
            Add New Student
          </Button>
        </Box>

        {/* Data Grid */}
        <Box sx={{ 
          height: 500, 
          width: "100%",
          "& .MuiDataGrid-root": {
            border: "none",
            borderRadius: 3,
          },
          "& .MuiDataGrid-columnHeaders": {
            background: "linear-gradient(135deg, rgba(102,126,234,0.1) 0%, rgba(118,75,162,0.1) 100%)",
            borderRadius: 3,
            borderBottom: "2px solid rgba(102,126,234,0.2)",
          },
          "& .MuiDataGrid-columnHeaderTitle": {
            fontWeight: 700,
            color: theme.palette.primary.main,
          },
          "& .MuiDataGrid-row": {
            transition: "all 0.2s ease",
            "&:hover": {
              background: "linear-gradient(135deg, rgba(102,126,234,0.05) 0%, rgba(118,75,162,0.05) 100%)",
              transform: "scale(1.002)",
            },
          },
          "& .MuiDataGrid-cell": {
            borderBottom: "1px solid rgba(0,0,0,0.08)",
          },
        }}>
          <DataGrid
            rows={rows}
            columns={columns}
            pageSize={7}
            loading={loading}
            disableRowSelectionOnClick
            sx={{
              '& .MuiDataGrid-cell:focus': {
                outline: 'none',
              },
              '& .MuiDataGrid-columnHeader:focus': {
                outline: 'none',
              },
            }}
          />
        </Box>
      </Paper>

      {/* Add/Edit Student Dialog */}
      <Dialog 
        open={open} 
        onClose={handleClose} 
        PaperProps={{ 
          sx: { 
            borderRadius: 4,
            background: "linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(248,249,252,0.98) 100%)",
            backdropFilter: "blur(20px)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
            minWidth: 450,
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 4,
              background: "linear-gradient(90deg, #667eea, #764ba2)",
            }
          } 
        }}
      >
        <DialogTitle
          sx={{
            background: "linear-gradient(135deg, rgba(102,126,234,0.1) 0%, rgba(118,75,162,0.1) 100%)",
            color: theme.palette.primary.main,
            fontWeight: 700,
            fontSize: "1.5rem",
            textAlign: "center",
            py: 3,
          }}
        >
          <SchoolIcon sx={{ fontSize: 32, mb: 1, display: 'block', mx: 'auto' }} />
          {editRow ? "Edit Student" : "Add New Student"}
        </DialogTitle>
        <DialogContent sx={{ p: 4 }}>
          <Box sx={{ textAlign: "center", mb: 3 }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                mx: "auto",
                mb: 2,
                border: `4px solid ${theme.palette.primary.main}`,
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              }}
            >
              <PersonIcon sx={{ fontSize: 40 }} />
            </Avatar>
          </Box>
          
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                label="Full Name"
                fullWidth
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                variant="outlined"
                placeholder="Enter student's full name"
                required
                sx={{ mb: 2 }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Enrollment Number"
                fullWidth
                value={form.enrollmentNumber}
                onChange={(e) => setForm({ ...form, enrollmentNumber: e.target.value.toUpperCase() })}
                variant="outlined"
                placeholder="e.g., ENR0012345"
                required
                helperText="Enter unique enrollment number (8-12 alphanumeric characters)"
                inputProps={{
                  pattern: "[A-Z0-9]{8,12}",
                  title: "8-12 alphanumeric characters"
                }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 2 }}>
          <Button 
            onClick={handleClose} 
            variant="outlined"
            sx={{
              borderRadius: 3,
              px: 4,
              fontWeight: 600,
              borderWidth: 2,
              "&:hover": {
                borderWidth: 2,
              }
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSave}
            variant="contained"
            disabled={saveLoading}
            sx={{ 
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              borderRadius: 3,
              px: 4,
              fontWeight: 600,
              boxShadow: "0 8px 24px rgba(102,126,234,0.4)",
              "&:hover": {
                boxShadow: "0 12px 32px rgba(102,126,234,0.5)",
              }
            }}
          >
            {saveLoading ? "Saving..." : editRow ? "Update Student" : "Add Student"}
          </Button>
        </DialogActions>
        {saveLoading && <LinearProgress sx={{ height: 3 }} />}
      </Dialog>

      {/* Delete Dialog */}
      <Dialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false })}
        PaperProps={{ 
          sx: { 
            borderRadius: 4,
            background: "linear-gradient(135deg, rgba(255,255,255,0.98) 0%, rgba(252,248,248,0.98) 100%)",
            backdropFilter: "blur(20px)",
            boxShadow: "0 20px 60px rgba(244,67,54,0.2)",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 4,
              background: "linear-gradient(90deg, #f44336, #e53935)",
            }
          } 
        }}
      >
        <DialogTitle sx={{ color: "error.main", fontWeight: 700, textAlign: "center", py: 3 }}>
          <DeleteIcon sx={{ fontSize: 48, mb: 2, opacity: 0.8 }} />
          <br />
          Confirm Deletion
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" textAlign="center" sx={{ mb: 2 }}>
            Are you sure you want to delete student
          </Typography>
          <Typography variant="h6" textAlign="center" color="error" fontWeight="700" sx={{ mb: 2 }}>
            "{deleteDialog.name}"?
          </Typography>
          <Typography variant="body2" color="text.secondary" textAlign="center">
            This action cannot be undone and will permanently remove the student record.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 2 }}>
          <Button 
            onClick={() => setDeleteDialog({ open: false })} 
            variant="outlined"
            sx={{
              borderRadius: 3,
              px: 4,
              fontWeight: 600,
            }}
          >
            Cancel
          </Button>
          <Button
            color="error"
            variant="contained"
            onClick={() => handleDelete(deleteDialog.id)}
            disabled={deleteLoading}
            sx={{
              borderRadius: 3,
              px: 4,
              fontWeight: 600,
              background: "linear-gradient(135deg, #f44336 0%, #e53935 100%)",
              boxShadow: "0 8px 24px rgba(244,67,54,0.4)",
              "&:hover": {
                boxShadow: "0 12px 32px rgba(244,67,54,0.5)",
              }
            }}
          >
            {deleteLoading ? "Deleting..." : "Delete Student"}
          </Button>
        </DialogActions>
        {deleteLoading && <LinearProgress color="error" sx={{ height: 3 }} />}
      </Dialog>

      {/* Alerts */}
      <Snackbar
        open={alert.open}
        autoHideDuration={4000}
        onClose={() => setAlert({ ...alert, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          severity={alert.severity}
          sx={{ 
            borderRadius: 3,
            boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
            fontWeight: 600,
            alignItems: "center",
            "& .MuiAlert-icon": {
              fontSize: "2rem",
            }
          }}
          onClose={() => setAlert({ ...alert, open: false })}
        >
          {alert.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default MockApi;