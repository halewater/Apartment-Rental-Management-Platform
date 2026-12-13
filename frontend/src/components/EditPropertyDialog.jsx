import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  FormControlLabel,
  Switch,
} from "@mui/material";

export default function EditPropertyDialog({ property, onClose, onSave }) {
  const [form, setForm] = useState({
    title: property.title,
    location: property.location,
    price: property.price,
    isAvailable: property.isAvailable,
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(property._id, { ...form, price: Number(form.price) });
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="xs">
      <form onSubmit={handleSubmit}>
        <DialogTitle>Edit Property</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <TextField
              label="Title"
              name="title"
              required
              value={form.title}
              onChange={handleChange}
            />
            <TextField
              label="Location"
              name="location"
              required
              value={form.location}
              onChange={handleChange}
            />
            <TextField
              label="Price"
              name="price"
              type="number"
              required
              value={form.price}
              onChange={handleChange}
              slotProps={{ htmlInput: { min: 0 } }}
            />
            <FormControlLabel
              label="Available for rent"
              control={
                <Switch
                  checked={form.isAvailable}
                  onChange={(e) =>
                    setForm({ ...form, isAvailable: e.target.checked })
                  }
                />
              }
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained">
            Save
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
