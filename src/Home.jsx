import { Link } from "react-router-dom";

const Home = ({ count = 0 }) => {
  return (
    <>
      <section className="home-hero">
        <div className="home-hero-inner">
          <span className="eyebrow">People Directory · Est. 1998</span>
          <div className="home-hero-rule" />
          <h1 className="home-hero-title">
            Every employee, <em>on the record.</em>
          </h1>
          <p className="home-hero-sub">
            WolfCore.Tech is a private advisory firm of 340 people across three
            offices. This directory is the single, current record of who works
            here, what they do, and how to reach them.
          </p>
          <div className="home-hero-actions">
            <Link to="/registration" className="btn-primary">
              Register an employee
            </Link>
            <Link to="/database" className="btn-ghost">
              Open the database
            </Link>
          </div>
        </div>
      </section>

      <div className="home-stats">
        <div className="stat-card">
          <div className="stat-number">{count}</div>
          <div className="stat-label">Employees on file</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">7</div>
          <div className="stat-label">Departments</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">3</div>
          <div className="stat-label">Offices</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">1998</div>
          <div className="stat-label">Founded</div>
        </div>
      </div>

      <section className="home-section">
        <div className="home-section-head">
          <span className="eyebrow">About the firm</span>
          <h2>A quieter way to work</h2>
          <p>
            We advise a small number of clients on the decisions that matter
            most to them, and we hire the same way — carefully, and for the long
            term. Here's what that means day to day.
          </p>
        </div>
        <div className="about-grid">
          <div className="about-block">
            <h3>What we do</h3>
            <p>
              Financial, operational and strategic advisory work for
              family-owned businesses and private institutions. No two
              engagements look alike.
            </p>
          </div>
          <div className="about-block">
            <h3>How we're organized</h3>
            <p>
              Seven departments, three offices, one roster. This system is how
              every team keeps its record of who's who and where to find them.
            </p>
          </div>
          <div className="about-block">
            <h3>What this tool is for</h3>
            <p>
              Register new hires, keep contact and role details current, and
              search the firm-wide roster in seconds — no spreadsheets required.
            </p>
          </div>
        </div>
      </section>

      <section className="home-details">
        <div className="details-grid">
          <div>
            <span className="eyebrow">Company details</span>
            <h2>WolfCore.Tech</h2>
            <p>
              A private advisory partnership headquartered in Boston, with
              additional offices in Edinburgh and Singapore. This directory is
              maintained by People Operations and updated continuously as staff
              join, move, or leave the firm.
            </p>
          </div>
          <div className="detail-list">
            <div className="detail-row">
              <span>Headquarters</span>
              <span>140 Federal Street, Boston, MA</span>
            </div>
            <div className="detail-row">
              <span>Other offices</span>
              <span>Edinburgh · Singapore</span>
            </div>
            <div className="detail-row">
              <span>People Operations</span>
              <span>people@WolfCoretech.com</span>
            </div>
            <div className="detail-row">
              <span>General line</span>
              <span>+1 (617) 555-0148</span>
            </div>
            <div className="detail-row">
              <span>Office hours</span>
              <span>Mon–Fri, 8:30–6:00 ET</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
