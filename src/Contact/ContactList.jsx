import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  TextField,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  Checkbox,
} from "@mui/material";

export default function ContactListMUI() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [filterBy, setFilterBy] = useState("name");
  const [selected, setSelected] = useState([]);

  const getToken = () => {
    const user = JSON.parse(localStorage.getItem("user"));
    return user?.token || user?.data?.token;
  };

  const fetchContacts = async () => {
    try {
      const token = getToken();
      const res = await axios.get(
        "http://srv1022055.hstgr.cloud:3001/api/contact/all",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setContacts(res.data.data);
    } catch (err) {
      alert("Failed to fetch contacts");
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const deleteSelected = async () => {
    if (selected.length === 0) return;

    try {
      const token = getToken();

      for (let id of selected) {
        await axios.delete(
          `http://srv1022055.hstgr.cloud:3001/api/contact/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      alert("Selected contacts deleted!");
      setSelected([]);
      fetchContacts();
    } catch (err) {
      alert("Bulk delete error");
    }
  };

  const filtered = contacts.filter((c) => {
    const name = c.display_name?.toLowerCase();
    const email = c.emails?.[0]?.email?.toLowerCase();
    const phone = c.phones?.[0]?.phone_number;

    const s = search.toLowerCase();

    if (filterBy === "name") return name?.includes(s);
    if (filterBy === "email") return email?.includes(s);
    if (filterBy === "phone") return phone?.includes(s);

    return true;
  });

  return (
    <Box sx={{ p: 3 }}>
      <h2>Contact List (Material UI)</h2>

      {/* TOP BAR: Search + Filter + Buttons */}
      <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
        <TextField
          label="Search"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          fullWidth
        />

        <Select
          value={filterBy}
          onChange={(e) => setFilterBy(e.target.value)}
          sx={{ width: 150 }}
        >
          <MenuItem value="name">Name</MenuItem>
          <MenuItem value="email">Email</MenuItem>
          <MenuItem value="phone">Phone</MenuItem>
        </Select>

        {/* CREATE CONTACT BUTTON */}
        <Button
          variant="contained"
          color="primary"
          onClick={() => (window.location.href = "/create-contact")}
        >
          + Create Contact
        </Button>

        {/* DELETE SELECTED BUTTON */}
        <Button
          variant="contained"
          color="error"
          disabled={selected.length === 0}
          onClick={deleteSelected}
        >
          Delete Selected ({selected.length})
        </Button>
      </Box>

      {/* Contact Table */}
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><b>Select</b></TableCell>
            <TableCell><b>Name</b></TableCell>
            <TableCell><b>Email</b></TableCell>
            <TableCell><b>Phone</b></TableCell>
            <TableCell><b>Chat</b></TableCell>
            <TableCell><b>Edit</b></TableCell>
            <TableCell><b>Delete</b></TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {filtered.map((c) => (
            <TableRow key={c.id}>
              <TableCell>
                <Checkbox
                  checked={selected.includes(c.id)}
                  onChange={() => toggleSelect(c.id)}
                />
              </TableCell>

              <TableCell>{c.display_name}</TableCell>
              <TableCell>{c.emails?.[0]?.email || "N/A"}</TableCell>
              <TableCell>{c.phones?.[0]?.phone_number || "N/A"}</TableCell>

              <TableCell>
                <Button
                  variant="contained"
                  onClick={() => (window.location.href = `/chat/${c.id}`)}
                >
                  Chat
                </Button>
              </TableCell>

              <TableCell>
                <Button
                  variant="contained"
                  color="secondary"
                  onClick={() =>
                    (window.location.href = `/edit-contact/${c.id}`)
                  }
                >
                  Edit
                </Button>
              </TableCell>

              <TableCell>
                <Button
                  variant="contained"
                  color="error"
                  onClick={() => deleteSelected([c.id])}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {filtered.length === 0 && <p>No contacts found</p>}
    </Box>
  );
}
