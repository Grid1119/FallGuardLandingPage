import React from 'react';
import './App.css';

function App() {
  return (
    <div className="landing-container">
      {/* --- HEADER/NAV --- */}
      <header className="navbar">
        <nav>
          <a href="#overview">Overview</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="btn-primary">Download Now</button>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="hero">
        <div className="hero-content">
          <p className="subtitle">FALLGUARD: An AI Smart camera that detect fall accident   </p>
          <h1>INVEST IN <span>PROTECTING</span> YOUR FAMILY FROM <span>ACCIDENT</span></h1>
          <p className="hero-description">
            We provide advanced AI-driven security solutions to monitor and 
            detect incidents before they escalate, ensuring peace of mind.
          </p>
          <button className="btn-outline">Download App</button>
        </div>
        <div className="hero-image">
          {/* Replace with your camera image path */}
          <img src="/camera-top.png" alt="Security Camera" />
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section className="services">
        <h2>FALLGUARD SERVICE</h2>
        <p className="service-intro">Personalized monitoring designed to provide the ultimate health and emergency response for your loved ones.</p>
        
        <div className="service-grid">
          <div className="service-card">
            <div className="icon">🚶</div>
            <h3>Smart Personal Detection Technology</h3>
            <p>Utilizing AI to recognize human movement and detect falls immediately.</p>
          </div>
          <div className="service-card">
            <div className="icon">🔔</div>
            <h3>Instant Alerts and Notifications</h3>
            <p>Receive real-time alerts on your mobile device the moment an event is detected.</p>
          </div>
          <div className="service-card">
            <div className="icon">🛡️</div>
            <h3>Continuous Monitoring & Constant Update</h3>
            <p>24/7 surveillance with automatic cloud updates for maximum security.</p>
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section className="about">
        <div className="about-content">
          <div className="about-visuals">
             <div className="detection-frames">
                {/* Simulated AI frames from your image */}
                <div className="frame-box">Active</div>
                <div className="frame-box">Alert</div>
                <div className="frame-box">Danger</div>
             </div>
             <h2>ABOUT</h2>
             <p>All-around detection technology provides security and peace of mind by notifying your emergency contacts immediately.</p>
             <p>Our AI learns continuously to distinguish between regular movement and accidental falls, reducing false alarms.</p>
          </div>
          <div className="about-camera">
            <img src="/camera-bottom.png" alt="AI Camera" />
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section className="contact">
        <h2>CONTACT</h2>
        <div className="contact-container">
          <div className="contact-form">
            <h3>Get In Touch</h3>
            <p>For inquiries, updates, and more, reach out to our team.</p>
            <input type="text" placeholder="Full Name" />
            <input type="email" placeholder="Email Address" />
            <textarea placeholder="Message"></textarea>
            <button className="btn-primary">Submit</button>
          </div>
          <div className="contact-preview">
             <img src="/monitoring-preview.jpg" alt="Live Feed" />
          </div>
        </div>
      </section>

      <footer>
        <p>© 2026 FallGuard Security. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;