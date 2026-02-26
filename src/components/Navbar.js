import React from "react";

function Navbar({ search, setSearch, handleSearch }) {
  return (
    <nav className="navbar">
      <h2>🎬 Movie App</h2>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search movie..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </nav>
  );
}

export default Navbar;