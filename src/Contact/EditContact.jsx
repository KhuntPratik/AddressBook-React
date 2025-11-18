import React, { useState, useEffect } from "react";
import { Box, Button, TextField, Paper, Typography } from "@mui/material";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditContact() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    display_name: "",
    given_name: "",
    family_name: "",
    phones: [{ phone_number: "" }],
    emails: [{ email: "" }],
  });

  const [loading, setLoading] = useState(false);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };


  const handlePhoneChange = (index, value) => {
    const updated = [...formData.phones];
    updated[index].phone_number = value;
    setFormData((prev) => ({ ...prev, phones: updated }));
  };

 
  const addPhone = () => {
    setFormData((prev) => ({
      ...prev,
      phones: [...prev.phones, { phone_number: "" }],
    }));
  };

  const removePhone = (index) => {
    const updated = formData.phones.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, phones: updated }));
  };


  const handleEmailChange = (index, value) => {
    const updated = [...formData.emails];
    updated[index].email = value;
    setFormData((prev) => ({ ...prev, emails: updated }));
  };

  const addEmail = () => {
    setFormData((prev) => ({
      ...prev,
      emails: [...prev.emails, { email: "" }],
    }));
  };

  // Remove email
  const removeEmail = (index) => {
    const updated = formData.emails.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, emails: updated }));
  };


  useEffect(() => {
    const fetchContact = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        const token = storedUser?.token || storedUser?.data?.token;

        const res = await axios.get(
          `http://srv1022055.hstgr.cloud:3001/api/contact/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        const data = res.data.data[0];

        setFormData({
          display_name: data.display_name,
          given_name: data.given_name,
          family_name: data.family_name,
          phones: data.phones?.length
            ? data.phones.map((p) => ({ phone_number: p.phone_number }))
            : [{ phone_number: "" }],
          emails: data.emails?.length
            ? data.emails.map((e) => ({ email: e.email }))
            : [{ email: "" }],
        });
      } catch (err) {
        alert("Error fetching contact");
      }
    };

    fetchContact();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      const token = storedUser?.token || storedUser?.data?.token;

      const payload = {
        display_name: formData.display_name,
        given_name: formData.given_name,
        family_name: formData.family_name,
        phones: formData.phones.map((p) => ({
          phone_number: p.phone_number,
          is_primary: 1,
        })),
        emails: formData.emails.map((e) => ({
          email: e.email,
          is_primary: 1,
        })),
      };

      await axios.put(
        `http://srv1022055.hstgr.cloud:3001/api/contact/update/${id}`,
        payload,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Contact updated successfully!");
      navigate("/all-contacts");
    } catch (err) {
      alert("Update failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ p: 3, display: "flex", justifyContent: "center" }}>
      <Paper sx={{ p: 3, width: 450 }}>
        <Typography variant="h6" mb={2}>
          Edit Contact
        </Typography>

        <form onSubmit={handleUpdate}>
          <TextField
            fullWidth
            label="Display Name"
            name="display_name"
            value={formData.display_name}
            onChange={handleChange}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Given Name"
            name="given_name"
            value={formData.given_name}
            onChange={handleChange}
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Family Name"
            name="family_name"
            value={formData.family_name}
            onChange={handleChange}
            sx={{ mb: 2 }}
          />

   
          <Typography fontWeight={600} mt={1}>
            Phone Numbers
          </Typography>

          {formData.phones.map((phone, index) => (
            <Box key={index} sx={{ display: "flex", gap: 1, mb: 1 }}>
              <TextField
                label={`Phone ${index + 1}`}
                fullWidth
                value={phone.phone_number}
                onChange={(e) =>
                  handlePhoneChange(index, e.target.value)
                }
              />
              <Button
                color="error"
                onClick={() => removePhone(index)}
                disabled={formData.phones.length === 1}
              >
                X
              </Button>
            </Box>
          ))}

          <Button onClick={addPhone} sx={{ mb: 2 }}>
            + Add Phone
          </Button>

  
          <Typography fontWeight={600} mt={2}>
            Emails
          </Typography>

          {formData.emails.map((email, index) => (
            <Box key={index} sx={{ display: "flex", gap: 1, mb: 1 }}>
              <TextField
                label={`Email ${index + 1}`}
                fullWidth
                value={email.email}
                onChange={(e) =>
                  handleEmailChange(index, e.target.value)
                }
              />
              <Button
                color="error"
                onClick={() => removeEmail(index)}
                disabled={formData.emails.length === 1}
              >
                X
              </Button>
            </Box>
          ))}

          <Button onClick={addEmail} sx={{ mb: 2 }}>
            + Add Email
          </Button>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Contact"}
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
