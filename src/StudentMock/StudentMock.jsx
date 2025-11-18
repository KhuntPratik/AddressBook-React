import { useEffect, useState } from "react";
import axios from "axios";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    Typography,
    CircularProgress,
    Box,
    Dialog,
    DialogTitle,
    DialogContent,
    Button,
    DialogActions,
    Alert,
    Snackbar,
    Chip,
    Avatar,
    IconButton,
    Card,
    alpha,
    useTheme
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import {
    Delete as DeleteIcon,
    Add as AddIcon,
    Edit as EditIcon,
    School as SchoolIcon,
    Person as PersonIcon
} from "@mui/icons-material";

export default function StudentMock() {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const theme = useTheme();

    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "success",
    });

    const [deleteLoading, setDeleteLoading] = useState(false);
    const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null, name: "" });

    const navigate = useNavigate();

    const url = "https://691afb0c2d8d78557570f7d9.mockapi.io/api/student/Student";

    const fetchData = async () => {
        try {
            const res = await axios.get(url);
            setRows(res.data);
        } catch (err) {
            setSnackbar({
                open: true,
                message: "Failed to fetch data",
                severity: "error",
            });
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            setDeleteLoading(true);
            await axios.delete(`${url}/${id}`);
            setRows((prev) => prev.filter((r) => r.id !== id));
            setSnackbar({
                open: true,
                message: "Student deleted successfully",
                severity: "success",
            });
            setDeleteDialog({ open: false, id: null, name: "" });
        } catch (error) {
            setSnackbar({
                open: true,
                message: "Failed to delete student",
                severity: "error",
            });
        } finally {
            setDeleteLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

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
                    Manage student records and information
                </Typography>
            </Box>

            {/* Main Content Card */}
            <Card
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
                        p: 3,
                        background: "linear-gradient(90deg, rgba(102,126,234,0.05), rgba(118,75,162,0.05))",
                        borderRadius: 3,
                        border: "1px solid rgba(102,126,234,0.1)"
                    }}
                >
                    <Box>
                        <Typography variant="h5" fontWeight="700" color="primary">
                            Student Records
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {rows.length} students found in database
                        </Typography>
                    </Box>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={() => navigate("/add-student")}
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

                {loading ? (
                    <Box display="flex" justifyContent="center" alignItems="center" py={8}>
                        <CircularProgress 
                            size={60} 
                            sx={{ 
                                color: theme.palette.primary.main,
                                '& .MuiCircularProgress-circle': {
                                    strokeLinecap: 'round',
                                }
                            }} 
                        />
                    </Box>
                ) : (
                    <TableContainer 
                        component={Paper}
                        sx={{
                            borderRadius: 3,
                            boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
                            border: "1px solid rgba(0,0,0,0.05)",
                            overflow: "hidden",
                        }}
                    >
                        <Table>
                            <TableHead>
                                <TableRow
                                    sx={{
                                        background: "linear-gradient(135deg, rgba(102,126,234,0.1) 0%, rgba(118,75,162,0.1) 100%)",
                                        borderBottom: "2px solid rgba(102,126,234,0.2)",
                                    }}
                                >
                                    <TableCell sx={{ fontWeight: 700, color: "primary.main", fontSize: "1rem", py: 3 }}>
                                        Student
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 700, color: "primary.main", fontSize: "1rem", py: 3 }}>
                                        Enrollment Number
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 700, color: "primary.main", fontSize: "1rem", py: 3 }}>
                                        Status
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 700, color: "primary.main", fontSize: "1rem", py: 3 }}>
                                        Created Date
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 700, color: "primary.main", fontSize: "1rem", py: 3, textAlign: "center" }}>
                                        Actions
                                    </TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>
                                {rows.map((item) => (
                                    <TableRow 
                                        key={item.id}
                                        sx={{
                                            transition: "all 0.2s ease",
                                            "&:hover": {
                                                background: "linear-gradient(135deg, rgba(102,126,234,0.05) 0%, rgba(118,75,162,0.05) 100%)",
                                                transform: "scale(1.002)",
                                            },
                                            "&:not(:last-child)": {
                                                borderBottom: "1px solid rgba(0,0,0,0.08)",
                                            }
                                        }}
                                    >
                                        <TableCell sx={{ py: 2.5 }}>
                                            <Box display="flex" alignItems="center" gap={2}>
                                                <Avatar
                                                    sx={{
                                                        width: 48,
                                                        height: 48,
                                                        border: `3px solid ${theme.palette.primary.main}`,
                                                        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                                                    }}
                                                >
                                                    <PersonIcon />
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="body1" fontWeight="600">
                                                        {item.name}
                                                    </Typography>
                                                    <Typography variant="body2" color="text.secondary">
                                                        {item.email || "No email provided"}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell sx={{ py: 2.5 }}>
                                            <Typography variant="body1" fontWeight="600" color="primary">
                                                {item.EnrollmentNumber || "N/A"}
                                            </Typography>
                                        </TableCell>
                                        <TableCell sx={{ py: 2.5 }}>
                                            <Chip 
                                                label="Active" 
                                                color="success" 
                                                variant="outlined"
                                                sx={{ 
                                                    fontWeight: 600,
                                                    borderWidth: 2
                                                }}
                                            />
                                        </TableCell>
                                        <TableCell sx={{ py: 2.5 }}>
                                            <Typography variant="body1" fontWeight="500">
                                                {formatDate(item.createdAt)}
                                            </Typography>
                                        </TableCell>
                                        <TableCell sx={{ py: 2.5, textAlign: "center" }}>
                                            <Box display="flex" gap={1} justifyContent="center">
                                                <IconButton
                                                    size="small"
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
                                                    onClick={() => setDeleteDialog({ open: true, id: item.id, name: item.name })}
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
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}
            </Card>

            {/* Delete Confirmation Dialog */}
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

            {/* Snackbar for notifications */}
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