import { Box, Typography, Divider } from "@mui/material";

export default function RequestList({ requests }) {
  return (
    <Box sx={{ width: "100%", wordBreak: "break-word" }}>
      <Divider sx={{ mb: 1 }} />
      <Typography variant="subtitle2">
        Pending requests ({requests.length})
      </Typography>

      {requests.map((request) => (
        <Typography key={request._id} variant="body2" sx={{ mt: 0.5 }}>
          {request.tenant?.name} ({request.tenant?.email})
        </Typography>
      ))}
    </Box>
  );
}

//Typography - Text styling
//Box - Layout component
