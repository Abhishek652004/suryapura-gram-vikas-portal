import "./App.css";

function App() {
  return (
    <>
      <nav className="navbar">
        <div className="container">
          <h2>सूर्यपुरा ग्राम विकास पोर्टल</h2>
        </div>
      </nav>

      <section className="hero">
        <div className="overlay">
          <h1>सूर्यपुरा ग्राम विकास पोर्टल</h1>
          <p>
            Empowering Education, Agriculture, Infrastructure and Digital
            Development for a Better Tomorrow.
          </p>

          <button>Explore Development</button>
        </div>
      </section>

      <section className="section">
        <h2>About Suryapura</h2>
        <p className="about-text">
          Suryapura is a model village focused on education, farmer welfare,
          infrastructure development, digital governance, and community growth.
        </p>
      </section>

      <section className="section">
        <h2>Village Development Areas</h2>

        <div className="cards">
          <div className="card">
            <h3>🏫 Education</h3>
            <p>
              Modern classrooms, digital learning initiatives, and quality
              education for every child.
            </p>
          </div>

          <div className="card">
            <h3>🌾 Agriculture</h3>
            <p>
              Smart farming techniques, irrigation support, and farmer training
              programs.
            </p>
          </div>

          <div className="card">
            <h3>🛣 Roads & Infrastructure</h3>
            <p>
              Better roads, street lighting, and improved village connectivity.
            </p>
          </div>

          <div className="card">
            <h3>🏛 Panchayat Services</h3>
            <p>
              Transparent governance and citizen-focused digital services.
            </p>
          </div>
        </div>
      </section>

      <section className="leader-section">
        <div className="leader-content">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500"
            alt="Leader"
            className="leader-img"
          />

          <div>
            <h2>Development Ambassador</h2>
            <p>
              Our vision is to build a self-reliant, educated, digitally
              empowered and prosperous village where every citizen benefits from
              sustainable development.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Latest Village Updates</h2>

        <div className="cards">
          <div className="card">
            <h3>🛣 New Road Project</h3>
            <p>Main village road completed successfully.</p>
          </div>

          <div className="card">
            <h3>🏫 Smart School Initiative</h3>
            <p>Digital classrooms launched for students.</p>
          </div>

          <div className="card">
            <h3>🌾 Farmer Support Program</h3>
            <p>Training workshops organized for local farmers.</p>
          </div>
        </div>
      </section>

      <section className="gallery-section">
        <h2>Village Highlights</h2>

        <div className="gallery">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef"
            alt="Farm"
          />

          <img
            src="https://images.unsplash.com/photo-1517048676732-d65bc937f952"
            alt="Education"
          />

          <img
            src="https://images.unsplash.com/photo-1524492449090-1abe1e4a8d98"
            alt="Village"
          />
        </div>
      </section>

      <section className="contact-section">
        <h2>Contact Panchayat Office</h2>

        <p>Email: info@suryapura.in</p>
        <p>Phone: +91 9876543210</p>
        <p>Address: Suryapura Village, India</p>
      </section>
    </>
  );
}

export default App;