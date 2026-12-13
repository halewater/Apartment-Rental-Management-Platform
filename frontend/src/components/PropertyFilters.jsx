import { Stack, TextField } from "@mui/material";

export default function PropertyFilters({ filters, setFilters }) {
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 3 }}>
      <TextField
        label="Search by location"
        name="location"
        value={filters.location}
        onChange={handleChange}
        fullWidth
      />
      <TextField
        label="Min price"
        name="minPrice"
        type="number"
        value={filters.minPrice}
        onChange={handleChange}
        fullWidth
      />
      <TextField
        label="Max price"
        name="maxPrice"
        type="number"
        value={filters.maxPrice}
        onChange={handleChange}
        fullWidth
      />
    </Stack>
  );
}
