import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Paper,
  Typography,
  IconButton,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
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
    phones: [
      { phone_number: "", phone_type: "mobile", is_primary: 1 },
    ],
    emails: [
      { email: "", email_type: "work", is_primary: 1 },
    ],
  });

  // Handle basic fields
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle phone change
  const handlePhoneChange = (e, index) => {
    const updated = [...formData.phones];
    updated[index][e.target.name] = e.target.value;
    setFormData({ ...formData, phones: updated });
  };

  // Add phone
  const addPhone = () => {
    setFormData({
      ...formData,
      phones: [...formData.phones, { phone_number: "", phone_type: "mobile", is_primary: 0 }],
    });
  };

  // Remove phone
  const removePhone = (index) => {
    const updated = formData.phones.filter((_, i) => i !== index);
    setFormData({ ...formData, phones: updated });
  };

  // Handle email change
  const handleEmailChange = (e, index) => {
    const updated = [...formData.emails];
    updated[index][e.target.name] = e.target.value;
    setFormData({ ...formData, emails: updated });
  };

  // Add email
  const addEmail = () => {
    setFormData({
      ...formData,
      emails: [...formData.emails, { email: "", email_type: "work", is_primary: 0 }],
    });
  };

  // Remove email
  const removeEmail = (index) => {
    const updated = formData.emails.filter((_, i) => i !== index);
    setFormData({ ...formData, emails: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const storedUser = localStorage.getItem("user");
    const parsedUser = storedUser ? JSON.parse(storedUser) : null;
    const token = parsedUser?.token;

    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      const res = await fetch(
        "http://srv1022055.hstgr.cloud:3001/api/contact/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      alert("Contact created!");
      navigate("/all-contacts");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <Box sx={{ padding: 3, display: "flex", justifyContent: "center", mt: 5 }}>
      <Paper sx={{ p: 3, width: 450 }}>
        <Typography variant="h6" mb={2}>
          Create Contact
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField fullWidth label="Display Name" name="display_name" margin="dense" onChange={handleChange} />
          <TextField fullWidth label="Given Name" name="given_name" margin="dense" onChange={handleChange} />
          <TextField fullWidth label="Family Name" name="family_name" margin="dense" onChange={handleChange} />

          {/* ---------------- PHONES ---------------- */}
          <Typography sx={{ mt: 2, fontWeight: "bold" }}>Phone Numbers</Typography>
          <Button startIcon={<AddIcon />} onClick={addPhone} sx={{ mb: 1 }}>
            Add Phone
          </Button>

          {formData.phones.map((p, index) => (
            <Box key={index} sx={{ display: "flex", gap: 1, alignItems: "center" }}>
              <TextField
                fullWidth
                label="Phone Number"
                name="phone_number"
                value={p.phone_number}
                onChange={(e) => handlePhoneChange(e, index)}
                margin="dense"
              />
              <IconButton
                color="error"
                onClick={() => removePhone(index)}
                disabled={index === 0}
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          ))}

          {/* ---------------- EMAILS ---------------- */}
          <Typography sx={{ mt: 2, fontWeight: "bold" }}>Emails</Typography>
          <Button startIcon={<AddIcon />} onClick={addEmail} sx={{ mb: 1 }}>
            Add Email
          </Button>

          {formData.emails.map((e, index) => (
            <Box key={index} sx={{ display: "flex", gap: 1, alignItems: "center" }}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                value={e.email}
                onChange={(ev) => handleEmailChange(ev, index)}
                margin="dense"
              />
              <IconButton
                color="error"
                onClick={() => removeEmail(index)}
                disabled={index === 0}
              >
                <DeleteIcon />
              </IconButton>
            </Box>
          ))}

          <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
            Save
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
