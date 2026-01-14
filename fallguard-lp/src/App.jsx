import React from 'react';
import './App.css';

function App() {
  return (
    <div className="landing-container">
      {/* --- HERO SECTION --- */}
      <section className="hero-section">
        <header className="navbar flex items-center justify-between px-6 md:px-12 lg:px-20">
          <div className="nav-links hidden md:flex gap-8 text-white font-medium">
            <a href="#overview" className="hover:underline">Overview</a>
            <a href="#about" className="hover:underline">About</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </div>
          <button className="btn-download-top bg-white text-primary-2 rounded-md px-4 py-2 font-extrabold shadow-md">Download App</button>
        </header>

        <div className="hero-grid grid grid-cols-1 md:grid-cols-2 items-center gap-6 px-6 md:px-20">
          <div className="hero-text text-left md:text-left">
            <p className="brand-subtitle text-sm md:text-xs tracking-wide">FALLGUARD: An AI smart camera that detect fall accident</p>
            <h1 className="text-3xl md:text-6xl font-heading font-extrabold leading-tight text-white uppercase">INVEST IN <br/><span className="font-normal">PROTECTING</span> <br/>YOUR FAMILY FROM <br/><span className="font-normal">ACCIDENT</span></h1>
            <p className="hero-description mt-4 tz  ext-sm md:text-base text-white/90 max-w-xl mx-auto md:mx-0 text-left">
              Elderly individuals and children are at high risk of falls, and the lack 
              of real-time monitoring and immediate alerts often leads to delayed 
              assistance and serious injuries.
            </p>
            <button className="btn-app-main mt-6 inline-block bg-white text-primary-2 font-extrabold rounded-lg px-6 py-3 shadow-lg">Download App</button>
          </div>
          <div className="hero-visual flex justify-center md:justify-end relative">
            <img src="/camera-top.png" alt="Top View Camera" className="floating-camera mx-auto md:mr-0 md:ml-auto" />
          </div>
        </div>
        <div className="hero-shape" aria-hidden="true"></div>
        {/* The bottom wave for the hero */}
        <div className="wave-bg hero-wave"></div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section className="services-section py-16 px-6 md:px-20">
        <div className="section-header mb-8">
          <h2>FALLGUARD SERVICE</h2>
          <p className="mt-4 text-muted">FallGuard Services provide real-time AI-powered fall detection, instant alerts, and emergency response to keep loved ones safe.</p>
        </div>
        
        <div className="services-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="service-card p-6">
            <div className="service-icon icon-fall">🚨</div>
            <h3 className="mt-4">Real-Time Fall Detection Monitoring</h3>
            <p className="mt-2">Uses AI-powered camera analytics to continuously monitor spaces and automatically detect fall accidents.</p>
          </div>
          <div className="service-card p-6">
            <div className="service-icon icon-alert">🔔</div>
            <h3 className="mt-4">Instant Alert & Notification Service</h3>
            <p className="mt-2">Sends immediate mobile alerts, emergency calls, and SMS notifications to caregivers when a fall is detected.</p>
          </div>
          <div className="service-card p-6">
            <div className="service-icon icon-view">📷</div>
            <h3 className="mt-4">Live Camera Viewing & Incident Review</h3>
            <p className="mt-2">Allows households to securely view live camera feeds and review short incident clips for quick assessment.</p>
          </div>
        </div>
        <div className="wave-bg service-wave"></div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section className="about-section">
        <div className="about-container">
          <div className="about-left">
            <div className="ai-frames-container">
              {/* Replace with your actual detection image */}
              <img src="ai-detection-demo.jpg" alt="AI Detection Frames" />
            </div>
            <div className="about-content-box">
               <h2>ABOUT</h2>
               <p>Allows household to securely view live camera feeds and review short incident clips for quick assessment and response.</p>
               <p>FallGuard transforms ordinary cameras into intelligent guardians, providing reliable protection without intrusive wearables. With FallGuard, safety is always watching.</p>
            </div>
          </div>
          <div className="about-right">
            <img src="camera-bottom.png" alt="Security Camera" className="side-camera" />
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section className="contact-section py-16 px-6 md:px-20">
        <h2 className="contact-title">CONTACT</h2>
        <div className="contact-card grid grid-cols-1 md:grid-cols-[1fr_420px] gap-8 bg-white p-6 rounded-lg shadow-card-lg">
          <div className="contact-info">              
            <div className="info-header">
            <h3 className="text-xl font-heading font-extrabold">Get in Touch</h3>
            <p className="mt-2 text-muted">For general inquiries, feel free to reach out our company. Fill out the form below for more information and question.</p>
            </div>
            <form className="custom-form mt-4 space-y-4">
              <div className="input-group">
                <label className="text-xs font-bold">FIRSTNAME</label>
                <div className="input-wrapper">
                  <span className="user-icon">👤</span>
                  <input type="text" placeholder="Ex. Jeff" />
                </div>
              </div>
              <div className="input-group">
                <label className="text-xs font-bold">LASTNAME</label>
                <div className="input-wrapper">
                  <span className="user-icon">👤</span>
                  <input type="text" placeholder="Ex. Benito" />
                </div>
              </div>
              <div className="input-group">
                <label className="text-xs font-bold">EMAIL ADDRESS</label>
                <div className="input-wrapper">
                  <span className="user-icon">📧</span>
                  <input type="email" placeholder="Ex. jeffreybenito11@gmail.com" />
                </div>
              </div>
              <div className="input-group">
                <label className="text-xs font-bold">MESSAGE</label>
                <textarea rows="3" className="w-full"></textarea>
              </div>
            </form>
          </div>
          <div className="contact-image-preview">
            <img src="kitchen-view.jpg" alt="CCTV Preview" className="rounded-lg"/>
          </div>
        </div>
        <div className="footer-socials mt-6 text-muted">
           <span>f</span> <span>i</span> <span>s</span>
        </div>
      </section>
    </div>
  );
}

export default App;