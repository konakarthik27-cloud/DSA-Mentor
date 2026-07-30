import { useState } from "react";
import { registerUser } from "../api/authApi";

function Register() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cfHandle, setCfHandle] = useState("");

  const handleRegister = async () => {

    if (!email || !password || !cfHandle) {
      alert("Please fill all fields");
      return;
    }

    try {

      const data = await registerUser({
        email,
        password,
        cfHandle,
      });

      alert(data.message);

      setEmail("");
      setPassword("");
      setCfHandle("");

    } catch (err) {

      alert(
        err.response?.data?.message || "Registration Failed"
      );

    }

  };

  return (

    <div
      style={{
        width: "400px",
        margin: "50px auto",
        display: "flex",
        flexDirection: "column",
        gap: "15px",
      }}
    >

      <h1>Register</h1>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <input
        placeholder="Codeforces Handle"
        value={cfHandle}
        onChange={(e) => setCfHandle(e.target.value)}
      />

      <button onClick={handleRegister}>
        Register
      </button>

    </div>

  );

}

export default Register;