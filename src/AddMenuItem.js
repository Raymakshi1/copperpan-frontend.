import React, { useState } from "react";
import { API } from "./api";

// Predefined restaurant menu categories
const categories = [
  "Breakfast",
  "Main Courses",
  "Fast Foods",
  "Salads",
  "Soups",
  "Sides",
  "Desserts",
  "Hot Drinks",
  "Cold Drinks",
  "Alcoholic Drinks",
  "Kids Menu",
  "Specials",        // Chef’s Specials (optional)
  "Starters",        // Appetizers (optional)
];

function AddMenuItem() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    description: ""
  });
  const [msg, setMsg] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    API.post("/menu-items", {
      ...form,
      price: Number(form.price),
      image: "default.jpg"
    })
      .then(() => setMsg("Item added!"))
      .catch((err) => setMsg("Error adding item."));
  }

  return (
    <div style={{ padding: 30 }}>
      <h2>Add Menu Item</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label style={{ marginLeft: 10 }}>Category:</label>
        <select
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        >
          <option value="">Select Category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <input
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <button type="submit">Add</button>
      </form>
      <p>{msg}</p>
    </div>
  );
}

export default AddMenuItem;
