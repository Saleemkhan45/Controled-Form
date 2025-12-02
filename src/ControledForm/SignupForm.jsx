import React, { useState } from 'react'

function SignupForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      setError("All fields are required!");
      return;
    }

    if (!form.email.includes("@")) {
      setError("Invalid email format");
      return;
    }

    setError("");
    alert("Signup Successful!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Signup Form</h2>

      <input
        type="text"
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
      />

      <p style={{ color: "red" }}>{error}</p>

      <button type="submit">Submit</button>
    </form>
  );
}

export default SignupForm;