import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Chip,
} from "@mui/material";

export default function PropertyCard({ property, children }) {
  return (
    <Card sx={{ display: "flex", flexDirection: "column" }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6">{property.title}</Typography>
        <Typography sx={{ color: "text.secondary" }}>
          {property.location}
        </Typography>
        <Typography variant="h5" sx={{ my: 1 }}>
          ₹{property.price.toLocaleString("en-IN")} / month
        </Typography>
        <Chip
          size="small"
          label={property.isAvailable ? "Available" : "Not available"}
          color={property.isAvailable ? "success" : "default"}
        />
      </CardContent>
      {children && <CardActions sx={{ p: 2, pt: 0 }}>{children}</CardActions>}
    </Card>
  );
}
