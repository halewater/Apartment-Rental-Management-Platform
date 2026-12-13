import { useEffect, useState } from "react";
import { Typography, Button, Alert, CircularProgress } from "@mui/material";
import api, { getError } from "../api";
import { useAuth } from "../AuthContext";
import PropertyFilters from "../components/PropertyFilters";
import PropertyGrid from "../components/PropertyGrid";
import PropertyCard from "../components/PropertyCard";

export default function Home() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [filters, setFilters] = useState({
    location: "",
    minPrice: "",
    maxPrice: "",
  });
  const [requested, setRequested] = useState([]);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/properties")
      .then((res) => setProperties(res.data))
      .catch((err) => setMessage({ type: "error", text: getError(err) }))
      .finally(() => setLoading(false));
  }, []);

  const handleRequest = async (propertyId) => {
    setRequested((ids) => [...ids, propertyId]);
    try {
      const res = await api.post("/requests", { propertyId });
      setMessage({ type: "success", text: res.data.message });
    } catch (err) {
      setRequested((ids) => ids.filter((id) => id !== propertyId));
      setMessage({ type: "error", text: getError(err) });
    }
  };

  const filtered = properties.filter(
    (p) =>
      p.location.toLowerCase().includes(filters.location.toLowerCase()) &&
      (!filters.minPrice || p.price >= Number(filters.minPrice)) &&
      (!filters.maxPrice || p.price <= Number(filters.maxPrice)),
  );

  if (loading) return <CircularProgress />;

  return (
    <>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Available Properties
      </Typography>

      <PropertyFilters filters={filters} setFilters={setFilters} />

      {message && (
        <Alert
          severity={message.type}
          sx={{ mb: 2 }}
          onClose={() => setMessage(null)}
        >
          {message.text}
        </Alert>
      )}

      {filtered.length === 0 && <Typography>No properties found.</Typography>}

      <PropertyGrid>
        {filtered.map((property) => (
          <PropertyCard key={property._id} property={property}>
            {user?.role === "Tenant" && (
              <Button
                variant="contained"
                fullWidth
                disabled={
                  !property.isAvailable || requested.includes(property._id)
                }
                onClick={() => handleRequest(property._id)}
              >
                {requested.includes(property._id)
                  ? "Requested"
                  : "Request Rental"}
              </Button>
            )}
          </PropertyCard>
        ))}
      </PropertyGrid>
    </>
  );
}
