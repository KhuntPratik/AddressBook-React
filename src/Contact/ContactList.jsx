import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Button,
  Checkbox,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function AllContacts() {
  const [contacts, setContacts] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ Fetch contacts
  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const storedUser = localStorage.getItem("user");
        let token = null;

        if (storedUser) {
          try {
            const parsed = JSON.parse(storedUser);
            token = parsed?.token || parsed?.data?.token;
          } catch {
            token = storedUser;
          }
        }

        if (!token) {
          alert("Please login first!");
          navigate("/");
          return;
        }

        const res = await fetch("http://srv1022055.hstgr.cloud:3001/api/contact/all", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to fetch contacts");

        const contactList =
          data.contacts || data.data || data.result || (Array.isArray(data) ? data : []);
        setContacts(contactList);
      } catch (err) {
        alert("Error: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, [navigate]);

  // ✅ Handle select toggle
  const handleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    );
  };

  // ✅ Handle logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/");
  };

  // ✅ Handle delete
  const handleDeleteSelected = async () => {
    if (selected.length === 0) {
      alert("Please select at least one contact to delete.");
      return;
    }

    const confirmDelete = window.confirm(
      `Are you sure you want to delete ${selected.length} contact(s)?`
    );
    if (!confirmDelete) return;

    const token =
      JSON.parse(localStorage.getItem("user"))?.token ||
      JSON.parse(localStorage.getItem("user"))?.data?.token;

    try {
      for (let id of selected) {
        await fetch(`http://srv1022055.hstgr.cloud:3001/api/contact/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      alert("✅ Selected contacts deleted successfully!");
      setContacts((prev) => prev.filter((c) => !selected.includes(c.id)));
      setSelected([]);
    } catch (err) {
      alert("❌ Error deleting contacts: " + err.message);
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={2}
          flexWrap="wrap"
          gap={2}
        >
          <Typography variant="h5" fontWeight={600}>
            All Contacts
          </Typography>

          <Box display="flex" gap={1}>
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate("/create-contact")}
            >
              + New Contact
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={handleDeleteSelected}
              disabled={selected.length === 0}
            >
              Delete Selected
            </Button>
            <Button variant="outlined" color="secondary" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        </Box>

        {loading ? (
          <Box display="flex" justifyContent="center" mt={4}>
            <CircularProgress />
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Select</TableCell>
                  <TableCell>Display Name</TableCell>
                  <TableCell>Company</TableCell>
                  <TableCell>Job Title</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Phone</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {contacts.length > 0 ? (
                  contacts.map((c, i) => (
                    <TableRow key={i}>
                      <TableCell>
                        <Checkbox
                          checked={selected.includes(c.id)}
                          onChange={() => handleSelect(c.id)}
                        />
                      </TableCell>
                      <TableCell>{c.display_name || "-"}</TableCell>
                      <TableCell>{c.company || "-"}</TableCell>
                      <TableCell>{c.job_title || "-"}</TableCell>
                      <TableCell>{c.emails?.[0]?.email || "-"}</TableCell>
                      <TableCell>{c.phones?.[0]?.phone_number || "-"}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      No contacts found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Box>
  );
}
