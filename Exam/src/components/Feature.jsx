function Features() {
  return (
    <section className="features">

      <div className="feature-grid">

        <div className="card">
          <div className="icon">📋</div>
          <h3>Realistic Mock Tests</h3>
          <p>Full mocks, sectional & topic tests.</p>
        </div>

        <div className="card">
          <div className="icon">📊</div>
          <h3>Deep Analytics</h3>
          <p>Track accuracy, percentile and weak topics.</p>
        </div>

        <div className="card">
          <div className="icon">🤖</div>
          <h3>AI Tutor</h3>
          <p>Instant exam-focused explanations.</p>
        </div>

        <div className="card">
          <div className="icon">🏆</div>
          <h3>Percentile & Ranks</h3>
          <p>See where you stand among aspirants.</p>
        </div>

      </div>

      <div className="blue-box">

        <div className="left">
          <h2>Everything you need to clear the cut-off</h2>

          <p>
            ExamForge gives you exam-accurate practice and
            insights to improve weak areas.
          </p>

          <button>Create Free Account</button>
        </div>

        <div className="right">
          <ul>
            <li>✔ Exam-grade timing & negative marking</li>
            <li>✔ Subject and topic-wise breakdowns</li>
            <li>✔ Percentile and rank on every test</li>
            <li>✔ AI tutor for instant doubt solving</li>
          </ul>
        </div>

      </div>

    </section>
  );
}

export default Features;