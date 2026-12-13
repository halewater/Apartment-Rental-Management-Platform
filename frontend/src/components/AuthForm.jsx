import { Paper, Typography, Stack, Alert, Button } from "@mui/material";

export default function AuthForm({ title, error, onSubmit, children }) {
  return (
    <Paper sx={{ p: 3, maxWidth: 400, mx: "auto" }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        {title}
      </Typography>
      <form onSubmit={onSubmit}>
        <Stack spacing={2}>
          {error && <Alert severity="error">{error}</Alert>}
          {children}
          <Button type="submit" variant="contained">
            {title}
          </Button>
        </Stack>
      </form>
    </Paper>
  );
}
