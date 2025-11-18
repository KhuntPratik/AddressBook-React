import { useState } from "react";
import axios from "axios";
import {
  Box,
  TextField,
  Button,
  Paper,
  Typography,
  Avatar,
  Snackbar,
  Alert,
  LinearProgress,
  Grid,
  alpha,
  useTheme,
  Container
} from "@mui/material";
import {
  School as SchoolIcon,
  Person as PersonIcon,
  Add as AddIcon
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function AddStudent() {
  const [form, setForm] = useState({
    name: "",
    EnrollmentNumber: ""
  });
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });
  const theme = useTheme();
  const navigate = useNavigate();

  const url = "https://691afb0c2d8d78557570f7d9.mockapi.io/api/student/Student";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!form.name || !form.EnrollmentNumber) {
      setSnackbar({
        open: true,
        message: "Please fill in all fields",
        severity: "error"
      });
      return;
    }

    setLoading(true);

    try {
      await axios.post(url, form);

      setSnackbar({
        open: true,
        message: "Student added successfully!",
        severity: "success"
      });

      // Clear form
      setForm({
        name: "",
        EnrollmentNumber: ""
      });

      // Redirect after success
      setTimeout(() => {
        navigate("/student-mock");
      }, 1500);

    } catch (err) {
      setSnackbar({
        open: true,
        message: "Failed to add student",
        severity: "error"
      });
    } finally {
      setLoading(false);
    }
  };

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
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
      <Container maxWidth="sm">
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
            Add New Student
          </Typography>
          <Typography variant="h6" sx={{ color: "rgba(255,255,255,0.8)" }}>
            Enter student details to create a new record
          </Typography>
        </Box>

        {/* Form Card */}
        <Paper
          sx={{
            p: 4,
            borderRadius: 4,
            background: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(20px)",
            boxShadow: "0 20px 60px rgba(0,0,0,0.2)",
            border: "1px solid rgba(255,255,255,0.3)",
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
          {/* Form Header */}
          <Box sx={{ textAlign: "center", mb: 4 }}>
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
              <SchoolIcon sx={{ fontSize: 40 }} />
            </Avatar>
            <Typography 
              variant="h4" 
              fontWeight="700" 
              color="primary"
              sx={{ mb: 1 }}
            >
              Student Information
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Please provide the student's details
            </Typography>
          </Box>

          <form onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Student Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  placeholder="Enter full name"
                  disabled={loading}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      background: "rgba(255,255,255,0.8)",
                      '&:hover fieldset': {
                        borderColor: theme.palette.primary.main,
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: theme.palette.primary.main,
                        borderWidth: 2,
                      },
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: theme.palette.primary.main,
                    }
                  }}
                  InputProps={{
                    startAdornment: (
                      <PersonIcon 
                        sx={{ 
                          mr: 1, 
                          color: theme.palette.primary.main,
                          opacity: 0.7 
                        }} 
                      />
                    ),
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Enrollment Number"
                  name="EnrollmentNumber"
                  value={form.EnrollmentNumber}
                  onChange={handleChange}
                  required
                  variant="outlined"
                  placeholder="Enter enrollment number"
                  disabled={loading}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 3,
                      background: "rgba(255,255,255,0.8)",
                      '&:hover fieldset': {
                        borderColor: theme.palette.primary.main,
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: theme.palette.primary.main,
                        borderWidth: 2,
                      },
                    },
                    '& .MuiInputLabel-root.Mui-focused': {
                      color: theme.palette.primary.main,
                    }
                  }}
                  InputProps={{
                    startAdornment: (
                      <SchoolIcon 
                        sx={{ 
                          mr: 1, 
                          color: theme.palette.primary.main,
                          opacity: 0.7 
                        }} 
                      />
                    ),
                  }}
                />
              </Grid>
            </Grid>

            {/* Action Buttons */}
            <Box sx={{ mt: 4, display: "flex", gap: 2 }}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => navigate("/student-mock")}
                disabled={loading}
                sx={{
                  borderRadius: 3,
                  py: 1.5,
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  borderWidth: 2,
                  "&:hover": {
                    borderWidth: 2,
                    background: alpha(theme.palette.primary.main, 0.1),
                  }
                }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                fullWidth
                disabled={loading}
                startIcon={<AddIcon />}
                sx={{
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  borderRadius: 3,
                  py: 1.5,
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  boxShadow: "0 8px 24px rgba(102,126,234,0.4)",
                  "&:hover": {
                    boxShadow: "0 12px 32px rgba(102,126,234,0.5)",
                    transform: "translateY(-2px)",
                  },
                  "&:disabled": {
                    background: "rgba(0,0,0,0.12)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                {loading ? "Adding Student..." : "Add Student"}
              </Button>
            </Box>

            {loading && (
              <LinearProgress 
                sx={{ 
                  mt: 2, 
                  borderRadius: 2,
                  height: 4,
                  background: alpha(theme.palette.primary.main, 0.1),
                  '& .MuiLinearProgress-bar': {
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  }
                }} 
              />
            )}
          </form>
        </Paper>

        {/* Back to List Button */}
        <Box sx={{ textAlign: "center", mt: 3 }}>
          <Button
            onClick={() => navigate("/student-mock")}
            sx={{
              color: "white",
              fontWeight: 600,
              "&:hover": {
                background: "rgba(255,255,255,0.1)",
              }
            }}
          >
            ← Back to Student List
          </Button>
        </Box>
      </Container>

      {/* Success/Error Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          severity={snackbar.severity}
          sx={{ 
            borderRadius: 3,
            boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
            fontWeight: 600,
            alignItems: "center",
            "& .MuiAlert-icon": {
              fontSize: "2rem",
            }
          }}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}