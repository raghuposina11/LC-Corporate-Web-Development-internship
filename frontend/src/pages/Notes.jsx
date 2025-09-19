import React, { useEffect, useState } from "react";
import axios from "axios";

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  const fetchNotes = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/notes", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (token) fetchNotes();
  }, [token]);

  const handleAddNote = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/notes/${editingId}`,
          { title, description },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setMessage("Note updated successfully!");
      } else {
        await axios.post(
          "http://localhost:5000/api/notes",
          { title, description },
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setMessage("Note added successfully!");
      }
      setTitle("");
      setDescription("");
      setEditingId(null);
      fetchNotes();
    } catch (err) {
      setMessage("Operation failed!");
      console.error(err);
    }
  };

  const handleEdit = (note) => {
    setTitle(note.title);
    setDescription(note.description);
    setEditingId(note._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/notes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage("Note deleted successfully!");
      fetchNotes();
    } catch (err) {
      setMessage("Delete failed!");
      console.error(err);
    }
  };

  return (
    <div className="notes-page">
      <h2>My Notes</h2>
      <form className="notes-form-container" onSubmit={handleAddNote}>
        <label className="notes-form-label" htmlFor="title">Title</label>
        <input
          className="notes-form-input"
          type="text"
          id="title"
          name="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter note title"
          required
        />

        <label className="notes-form-label" htmlFor="description">Description</label>
        <textarea
          className="notes-form-textarea"
          id="description"
          name="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter note description"
          rows={4}
          required
        />

        <button className="add-note-btn" type="submit">{editingId ? "Update" : "Add"} Note</button>
      </form>
      {message && <p className="message">{message}</p>}

      <div className="notes-container">
        {notes.map((note) => (
          <div className="note-card" key={note._id}>
            <div>
              <h3>{note.title}</h3>
              <p>{note.description}</p>
            </div>
            <div>
              <button className="edit-btn" onClick={() => handleEdit(note)}>Edit</button>
              <button className="delete-btn" onClick={() => handleDelete(note._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Notes;
