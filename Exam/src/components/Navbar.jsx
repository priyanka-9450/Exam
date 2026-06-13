function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <div className="logo-icon">🎓</div>
        <h2>ExamForge</h2>
      </div>

      <div className="nav-buttons">
        <button className="signin-btn">Sign In</button>
        <button className="start-btn">Get Started</button>
      </div>
    </nav>
  );
}

export default Navbar;