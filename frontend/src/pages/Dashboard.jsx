import { useEffect, useState } from "react";
import { Typography, Alert, Box, Button } from "@mui/material";
import api, { getError } from "../api";
import { useAuth } from "../AuthContext";
import AddPropertyForm from "../components/AddPropertyForm";
import PropertyGrid from "../components/PropertyGrid";
import PropertyCard from "../components/PropertyCard";
import RequestList from "../components/RequestList";
import EditPropertyDialog from "../components/EditPropertyDialog";

export default function Dashboard() {
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [propertyRes, requestRes] = await Promise.all([
          api.get("/properties"),
          api.get("/requests/my-properties"),
        ]);
        // the API has no "my listings" route, so filter by landlord id here
        setProperties(propertyRes.data.filter((p) => p.landlord === user._id));
        setRequests(requestRes.data);
      } catch (err) {
        setError(getError(err));
      }
    };
    loadData();
  }, [user._id]);

  const handleAdd = async (property) => {
    try {
      const res = await api.post("/properties", property);
      setProperties((list) => [...list, res.data]);
      setError("");
      return true;
    } catch (err) {
      setError(getError(err));
      return false;
    }
  };

  const handleUpdate = async (id, updates) => {
    try {
      const res = await api.put(`/properties/${id}`, updates);
      setProperties((list) => list.map((p) => (p._id === id ? res.data : p)));
      setError("");
    } catch (err) {
      setError(getError(err));
    }
    setEditing(null);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this property?")) return;
    try {
      await api.delete(`/properties/${id}`);
      setProperties((list) => list.filter((p) => p._id !== id));
      setError("");
    } catch (err) {
      setError(getError(err));
    }
  };

  return (
    <>
      <Typography variant="h4" sx={{ mb: 3 }}>
        My Properties
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <AddPropertyForm onAdd={handleAdd} />

      {properties.length === 0 && (
        <Typography>You have no properties yet.</Typography>
      )}

      <PropertyGrid>
        {properties.map((property) => (
          <PropertyCard key={property._id} property={property}>
            <Box sx={{ width: "100%" }}>
              <RequestList
                requests={requests.filter(
                  (r) => r.property?._id === property._id,
                )}
              />
              <Button onClick={() => setEditing(property)}>Edit</Button>
              <Button color="error" onClick={() => handleDelete(property._id)}>
                Delete
              </Button>
            </Box>
          </PropertyCard>
        ))}
      </PropertyGrid>

      {editing && (
        <EditPropertyDialog
          property={editing}
          onClose={() => setEditing(null)}
          onSave={handleUpdate}
        />
      )}
    </>
  );
}
