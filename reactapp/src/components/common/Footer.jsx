import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        padding: "10px",
        background: "#e9ecef",
        textAlign: "center",
        marginTop: "20px",
      }}
    >
      <p>© {new Date().getFullYear()} Job Interview Tracker</p>
    </footer>
  );
};

export default Footer;
