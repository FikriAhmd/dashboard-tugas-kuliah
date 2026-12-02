import React from 'react';

function Navbar({ nama, nim, jurusan }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>TaskFlow TI</h2>
        <span className="badge">{jurusan}</span>
      </div>
      <div className="nav-profile">
        <p className="student-name">{nama}</p>
        <p className="student-nim">NIM: {nim}</p>
      </div>
    </nav>
  );
}

export default Navbar;