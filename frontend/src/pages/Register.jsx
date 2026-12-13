import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { TextField, MenuItem } from "@mui/material";
import api, { getError } from "../api";
import { useAuth } from "../AuthContext";
import AuthForm from "../components/AuthForm";

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Tenant",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      return setError("Password must be at least 6 characters");
    }

    try {
      await api.post("/auth/register", form);
      const user = await login(form.email, form.password);
      navigate(user.role === "Landlord" ? "/dashboard" : "/");
    } catch (err) {
      setError(getError(err));
    }
  };

  return (
    <AuthForm title="Register" error={error} onSubmit={handleSubmit}>
      <TextField
        label="Name"
        name="name"
        required
        value={form.name}
        onChange={handleChange}
      />
      <TextField
        label="Email"
        name="email"
        type="email"
        required
        value={form.email}
        onChange={handleChange}
      />
      <TextField
        label="Password"
        name="password"
        type="password"
        required
        value={form.password}
        onChange={handleChange}
      />
      <TextField
        select
        label="Role"
        name="role"
        value={form.role}
        onChange={handleChange}
      >
        <MenuItem value="Tenant">Tenant</MenuItem>
        <MenuItem value="Landlord">Landlord</MenuItem>
      </TextField>
    </AuthForm>
  );
}
