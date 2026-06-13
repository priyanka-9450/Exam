function Hero() {
  return (
    <section className="hero">
      <div className="badge">
        Built for serious government exam aspirants
      </div>

      <h1 className="hero-title">
        Practice smarter.<span className="blue">score</span>
        <br />
        <span className="blue higer"> higher.</span>
      </h1>

      <p className="hero-text">
        Mock tests, performance analytics and an AI tutor for UPSC,
        UPPCS, SSC, Banking, Railway and Police exams.
      </p>

      <div className="hero-buttons">
        <button className="primary-btn">Start Free →</button>
        <button className="secondary-btn">Explore Mock Tests</button>
      </div>

      <div className="tags">
        <span>UPSC</span>
        <span>UPPCS</span>
        <span>SSC</span>
        <span>Banking</span>
        <span>Railway</span>
        <span>State Police</span>
        <span>WB Police</span>
      </div>
    </section>
  );
}

export default Hero;