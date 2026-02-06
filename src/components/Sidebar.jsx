import React from "react";

export default function Sidebar({ setPage }) {
  const menu = ["home", "about", "projects", "contact"];
  return (
    <aside>
      <h2>Joshua Pangilinan</h2>
      <nav>
        {menu.map((item) => (
          <div key={item} onClick={() => setPage(item)}>
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </div>
        ))}
      </nav>
      <div className="sidebar-footer">
        <p>Web & Mobile Developer</p>
        <p>UI/UX Designer</p>
      </div>
    </aside>
  );
}