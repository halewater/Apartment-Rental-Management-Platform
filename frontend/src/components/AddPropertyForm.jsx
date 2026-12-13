import { useState } from "react";
import { Stack, TextField, Button } from "@mui/material";

const emptyForm = { title: "", location: "", price: "" };

export default function AddPropertyForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const added = await onAdd({ ...form, price: Number(form.price) });
    if (added) setForm(emptyForm);
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>
        <TextField
          label="Title"
          name="title"
          required
          fullWidth
          value={form.title}
          onChange={handleChange}
        />
        <TextField
          label="Location"
          name="location"
          required
          fullWidth
          value={form.location}
          onChange={handleChange}
        />
        <TextField
          label="Price"
          name="price"
          type="number"
          required
          fullWidth
          value={form.price}
          onChange={handleChange}
          slotProps={{ htmlInput: { min: 0 } }}
        />
        <Button type="submit" variant="contained" sx={{ flexShrink: 0 }}>
          Add Property
        </Button>
      </Stack>
    </form>
  );
}

//MUI references
//TextField - styled inputs
//Stacks - vertical/horizontal alignment
