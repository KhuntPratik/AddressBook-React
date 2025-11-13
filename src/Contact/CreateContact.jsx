import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Grid,
} from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function CreateContact() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    display_name: "",
    given_name: "",
    family_name: "",
    company: "",
    job_title: "",
    notes: "",
    phone_number: "",
    phone_type: "",
    email: "",
    email_type: "",
  });

  const [loading, setLoading] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const storedUser = localStorage.getItem("user");
    const parsedUser = storedUser ? JSON.parse(storedUser) : null;
    const token = parsedUser?.token;

    if (!token) {
      alert("⚠️ Please login first!");
      navigate("/");
      return;
    }

    const payload = {
      display_name: formData.display_name,
      given_name: formData.given_name,
      family_name: formData.family_name,
      company: formData.company,
      job_title: formData.job_title,
      notes: formData.notes,
      phones: [
        {
          phone_number: formData.phone_number,
          phone_type: formData.phone_type,
          is_primary: 1,
        },
      ],
      emails: [
        {
          email: formData.email,
          email_type: formData.email_type,
          is_primary: 1,
        },
      ],
    };

    try {
      setLoading(true);
      const res = await fetch(
        "http://srv1022055.hstgr.cloud:3001/api/contact/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to create contact");
      }

      alert("✅ Contact created successfully!");
      navigate("/all-contacts"); // ⬅️ redirect to contact list
    } catch (error) {
      alert("❌ Error: " + error.message);
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #74ebd5 0%, #ACB6E5 100%)",
        p: 2,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Paper sx={{ p: 4, width: 500, borderRadius: 3 }} elevation={10}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h5" fontWeight={600}>
              Create New Contact
            </Typography>
            <Button color="error" onClick={handleLogout}>
              Logout
            </Button>
          </Box>

          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField fullWidth label="Display Name" name="display_name" value={formData.display_name} onChange={handleChange} required />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="Given Name" name="given_name" value={formData.given_name} onChange={handleChange} required />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="Family Name" name="family_name" value={formData.family_name} onChange={handleChange} required />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="Company" name="company" value={formData.company} onChange={handleChange} />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="Job Title" name="job_title" value={formData.job_title} onChange={handleChange} />
              </Grid>
              <Grid item xs={12}>
                <TextField fullWidth label="Notes" name="notes" value={formData.notes} onChange={handleChange} multiline rows={3} />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="Phone Number" name="phone_number" value={formData.phone_number} onChange={handleChange} required />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="Phone Type" name="phone_type" value={formData.phone_type} onChange={handleChange} required />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="Email" name="email" value={formData.email} onChange={handleChange} required />
              </Grid>
              <Grid item xs={6}>
                <TextField fullWidth label="Email Type" name="email_type" value={formData.email_type} onChange={handleChange} required />
              </Grid>
            </Grid>

            <Button type="submit" variant="contained" fullWidth sx={{ mt: 3, py: 1.2, fontWeight: 600 }} disabled={loading}>
              {loading ? "Creating..." : "Create Contact"}
            </Button>
          </Box>
        </Paper>
      </motion.div>
    </Box>
  );
}
