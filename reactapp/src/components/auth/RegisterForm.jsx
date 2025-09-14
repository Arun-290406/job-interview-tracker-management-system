import React from "react";

const RegisterForm = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h3>Register</h3>
      <form>
        <div>
          <label>Name:</label>
          <input type="text" placeholder="Enter full name" />
        </div>
        <div>
          <label>Email:</label>
          <input type="email" placeholder="Enter email" />
        </div>
        <div>
          <label>Password:</label>
          <input type="password" placeholder="Enter password" />
        </div>
        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default RegisterForm;
