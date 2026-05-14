import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div className="page">
      <style>{`
        body { margin: 0; background: #111; }

        .page {
          font-family: Arial, sans-serif;
          background: #f6efe7;
          color: #1f1a17;
          max-width: 1200px;
          margin: auto;
        }

        .hero {
          padding: 60px 8%;
          text-align: center;
        }

        .cover {
          width: 100%;
          border-radius: 24px;
          margin-bottom: 60px;
          box-shadow: 0 20px 50px rgba(0,0,0,.15);
        }

        h1 {
          font-size: 54px;
          line-height: 1.05;
          margin: 0;
        }

        h2 {
          color: #8b6f56;
          font-size: 38px;
        }

        p {
          font-size: 19px;
          line-height: 1.8;
        }

        .section {
          padding: 70px 8%;
        }

        .white {
          background: white;
        }

        .services {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 22px;
        }

        .card {
          background: #f6efe7;
          padding: 25px;
          border-radius: 18px;
          font-weight: bold;
          text-align: center;
          box-shadow: 0 10px 25px rgba(0,0,0,.06);
        }

        .dark {
          background: #1f1a17;
          color: white;
        }

.values {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

        .value-card {
          background: #2d2620;
          padding: 25px;
          border-radius: 18px;
        }

        .button {
          display: inline-block;
          background: #1f1a17;
          color: white;
          padding: 16px 32px;
          border-radius: 10px;
          text-decoration: none;
          font-weight: bold;
          margin-top: 20px;
        }
      `}</style>

      <section className="hero">
        <img className="cover" src="/cover.png" alt="Sean Virtual Assistant Cover" />

        <h1 style={{
          fontSize: "42px",
          color: "#8b6f56",
          marginBottom: "20px"
        }}>
          Virtual Assistant for Real Estate, Admin, and Marketing Support
        </h1>

        <p>
          I help property managers, real estate businesses, and busy entrepreneurs stay organized
          by handling daily admin work, customer support, property management tasks, and marketing support.
        </p>

<Link className="button" to="/contact">
  Contact Me
</Link>
      </section>

      <section className="section white">
        <h2>Services</h2>

        <div className="services">
          <div className="card">Property Management</div>
          <div className="card">Customer Support</div>
          <div className="card">Email Management</div>
          <div className="card">Calendar Management</div>
          <div className="card">Marketing</div>
          <div className="card">Social Media Management</div>
        </div>
      </section>

      <section className="section">
        <h2>Hi, I’m Sean</h2>

        <p>
          I’m a Virtual Assistant with hands-on experience in property management, admin support,
          customer service, and marketing tasks. I help with tenant communication, maintenance
          coordination, leasing support, email management, calendar management, CRM updates,
          customer support, listing updates, and social media support.
        </p>
      </section>

<section className="section white">
  <h2>Experience</h2>
  <p>
    Nearly 5 years supporting U.S.-based property management operations,
    including leasing support, tenant communication, maintenance coordination,
    vendor follow-ups, CRM updates, and admin tasks.
  </p>
</section>

<section className="section">
  <h2>Accomplishments</h2>
  <div className="services">
    <div className="card">Managed property management tasks remotely since 2021</div>
    <div className="card">Coordinated tenants, vendors, applicants, and contractors</div>
    <div className="card">Experienced with Buildium, LeadSimple, and Tenant Turner</div>
  </div>
</section>

<section className="section white">
  <h2>Why Work With Me</h2>
  <div className="services">
    <div className="card">Reliable and organized</div>
    <div className="card">Strong U.S. property management experience</div>
    <div className="card">Clear communication and follow-through</div>
  </div>
</section>

      <section className="section dark">
        <h2>My Values</h2>

        <div className="values">
          <div className="value-card">
            <h3>Loyalty</h3>
            <p>I value long-term trust and protecting the business I support.</p>
          </div>

          <div className="value-card">
            <h3>Reliability</h3>
            <p>I follow through and make sure important tasks do not get missed.</p>
          </div>

          <div className="value-card">
            <h3>Clear Communication</h3>
            <p>I keep updates simple, professional, and easy to understand.</p>
          </div>
        </div>
      </section>
    </div>
  )
}