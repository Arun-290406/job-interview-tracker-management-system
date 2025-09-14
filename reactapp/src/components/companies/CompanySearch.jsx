import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../../styles/companies/CompanySearch.css";

const CompanySearch = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [selectedCompanies, setSelectedCompanies] = useState([]);

  const [companies] = useState([
    { id: 1, name: "Google", location: "California, USA", openings: 12 },
    { id: 2, name: "Microsoft", location: "Washington, USA", openings: 9 },
    { id: 3, name: "Amazon", location: "Seattle, USA", openings: 15 },
    { id: 4, name: "Infosys", location: "Bangalore, India", openings: 7 },
    { id: 5, name: "TCS", location: "Mumbai, India", openings: 10 },
  ]);

  const filtered = companies.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase())
  );

  const toggleSelect = (company) => {
    if (selectedCompanies.some((c) => c.id === company.id)) {
      setSelectedCompanies(selectedCompanies.filter((c) => c.id !== company.id));
    } else {
      setSelectedCompanies([...selectedCompanies, company]);
    }
  };

  const handleCompare = () => {
    if (selectedCompanies.length < 2) {
      alert("Select at least 2 companies to compare.");
      return;
    }
    navigate("/companies/compare", { state: { companies: selectedCompanies } });
  };

  return (
    <div className="dashboard-container">
      <h2>Company Search</h2>
      <p>
        {user?.role === "admin"
          ? "Manage company listings and track job openings."
          : "Search for companies and explore job opportunities."}
      </p>

      <input
        type="text"
        placeholder="Search by company name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-bar"
      />

      <div className="dashboard-cards">
        {filtered.length > 0 ? (
          filtered.map((company) => (
            <div key={company.id} className="dashboard-card">
              <h3>{company.name}</h3>
              <p className="company">{company.location}</p>
              <span className="status scheduled">
                {company.openings} Openings
              </span>

              <div style={{ marginTop: "10px" }}>
                <button
                  className={`btn-secondary ${
                    selectedCompanies.some((c) => c.id === company.id)
                      ? "selected"
                      : ""
                  }`}
                  onClick={() => toggleSelect(company)}
                >
                  {selectedCompanies.some((c) => c.id === company.id)
                    ? "Remove"
                    : "Add to Compare"}
                </button>

                <button
                  className="btn-primary"
                  style={{ marginLeft: "8px" }}
                  onClick={() => navigate(`/companies/profile/${company.id}`)}
                >
                  View Profile
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No companies found.</p>
        )}
      </div>

      {selectedCompanies.length > 1 && (
        <div style={{ marginTop: "20px" }}>
          <button className="btn-primary" onClick={handleCompare}>
            Compare Selected Companies
          </button>
        </div>
      )}
    </div>
  );
};

export default CompanySearch;
