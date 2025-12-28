import { useState } from "react";
import { registerUser } from "../services/authService";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await registerUser({ name, email, password });
      alert("Registration successful");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Register</h2>

      <input className="form-control mb-3" placeholder="Name"
        onChange={(e) => setName(e.target.value)} />

      <input className="form-control mb-3" placeholder="Email"
        onChange={(e) => setEmail(e.target.value)} />

      <input className="form-control mb-3" type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)} />

      <button className="btn btn-success" onClick={handleRegister}>
        Register
      </button>
    </div>
  );
}

export default Register;
