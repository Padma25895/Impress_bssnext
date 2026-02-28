'use client'
import React, { useState } from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const Contact = () => {
  const [formData, setFormData] = useState({
    first_name: '',
    email: '',
    phone_number: '',
    message: '',
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('Message sent successfully!');
        setFormData({
          first_name: '',
          email: '',
          phone_number: '',
          message: '',
        });
      } else {
        setStatus('Failed to send message.');
      }
    } catch (error) {
      setStatus('An error occurred.');
    }
  };

  return (
    <>
      <Header />
      <main>
        <>
          <section className="hero-service-wrap hero-section-wrap hero-career-wrap hero-our-field-wrap">
            <div className="hero-section-content-wrap">
              <img
                src="../assets/imgs/bg-shape-1.svg"
                alt="Shape"
                className="animation-slide-left bg-shape"
              />
              <div className="custom-container">
                <div className="hero-portfolio-body">
                  <div className="hero-section-content text-center">
                    <h5 className="section-subtitle">Contact Us</h5>
                    <h2 className="section-title fade-in">
                      We are always open to talk
                    </h2>
                    <p>We have offices and teams all around the world.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Contact */}
          <section className="contact-area2">
            <div className="custom-container">
              <div className="contact-inner">
                <div className="contact-map-wrap">
                  <h4>Connect Us</h4>
                  <div id="map">
                    <div className="map-location-item">
                      <div className="map-location-item-inner">
                        <img src="assets/imgs/iflag.avif" alt="Flag" />
                        <div className="content">
                          <h3>Branch Office</h3>
                          <p>
                            7-33, Bharadwaj, Bapuji Nagar, Nacharam,
                            Hyderabad-500076
                          </p>
                        </div>
                      </div>
                      <span className="circle" />
                    </div>
                    <div className="map-location-item">
                      <div className="map-location-item-inner">
                        <img src="assets/imgs/adflag.svg" alt="Flag" />
                        <div className="content">
                          <h3>Branch Office</h3>
                          <p>
                            948, 9th Floor, Corniche Area, Dar Al Salam Tower,
                            Abu Dhabi United Arab Emirates.
                          </p>
                        </div>
                      </div>
                      <span className="circle" />
                    </div>
                    <div className="map-location-item">
                      <div className="map-location-item-inner">
                        <img src="assets/imgs/iflag.avif" alt="Flag" />
                        <div className="content">
                          <h3>Head Office</h3>
                          <p>
                            No.27A,NT Patel Road,Nerkundram, Koyambedu Chennai -
                            600 107. Land Mark : (Near MGR University)
                          </p>
                        </div>
                      </div>
                      <span className="circle" />
                    </div>
                    <img src="assets/imgs/map.svg" alt="Map" />
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section className="contact-area">
            <div className="custom-container">
              <div className="custom-row">
                <div className="contact-form-wrap">
                  <div className="contact-form-body">
                    <h5 className="section-subtitle">Contact</h5>
                    <h1 className="section-title">Lets get in touch</h1>
                    <p>
                      You can reach us anytime via{" "}
                      <a href="mailto:admin@impressbss.com">
                        admin@impressbss.com
                      </a>
                    </p>
                    {status && (
                      <div
                        className={`alert ${
                          status.includes('successfully')
                            ? 'alert-success'
                            : status.includes('Sending')
                            ? 'alert-info'
                            : 'alert-danger'
                        }`}
                        role="alert"
                        style={{ marginBottom: '20px' }}
                      >
                        {status}
                      </div>
                    )}
                    <form onSubmit={handleSubmit} className="contact-form">
                      <div className="input-row">
                        <div className="input-group">
                          <label htmlFor="first_name">First Name</label>
                          <input
                            id="first_name"
                            type="text"
                            name="first_name"
                            placeholder="First Name"
                            value={formData.first_name}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>
                      <div className="input-row">
                        <div className="input-group">
                          <label htmlFor="email">Email</label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Your Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                          />
                        </div>
                      </div>
                      <div className="input-row">
                        <div className="input-group phone-number1">
                          <label htmlFor="phone_number">Phone Number</label>
                          <input
                            id="phone_number"
                            type="text"
                            name="phone_number"
                            placeholder="Your Number"
                            value={formData.phone_number}
                            onChange={handleChange}
                          />
                        </div>
                      </div>
                      <div className="input-row">
                        <div className="input-group">
                          <label htmlFor="message">Message</label>
                          <textarea
                            name="message"
                            id="message"
                            placeholder="Leave us a message...."
                            value={formData.message}
                            onChange={handleChange}
                            required
                          ></textarea>
                        </div>
                      </div>
                      <div className="input-row">
                        <div className="input-group">
                          <button type="submit" className="theme-btn">
                            Get Started
                          </button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>

                <div className="contact-experience">
                  <ul>
                    <li>
                      <h1>
                        8+ <span>Years</span>
                      </h1>
                      <p>Field Experience </p>
                    </li>
                    <li>
                      <h1>
                        1000+ <span>Projects</span>
                      </h1>
                      <p>Done Around India </p>
                    </li>
                    <li>
                      <h1>99%</h1>
                      <p>Client Satisfaction</p>
                    </li>
                    <li>
                      <h1>
                        500+ <span>Clients</span>
                      </h1>
                      <p>Repeat Clients</p>
                    </li>
                    <li>
                      <h1>
                        20+ <span>Employees</span>
                      </h1>
                      <p>Our Employees</p>
                    </li>
                    <li>
                      <h1>
                        2 <span>Mins</span>
                      </h1>
                      <p>Response Time</p>
                    </li>
                  </ul>
                </div>

                <div className="contact-infos">
                  <div className="contact-infos-inner">
                    <div className="contact-info">
                      <img src="/assets/imgs/support-icon.svg" alt="Support" />
                      <h3>Contact Info</h3>
                      <p>
                        Sales : +91 95000 73236 / 95000 69794 <br />
                        admin@impressbss.com <br />
                        Support : +91 73959 37958
                      </p>
                    </div>
                    <div className="contact-office-info contact-info">
                      <img src="/assets/imgs/map-icon.svg" alt="Map" />
                      <h3>Head Office</h3>
                      <p>
                        No.27A,NT Patel Road,Nerkundram, Koyambedu Chennai -
                        Land Mark : (Near MGR University)
                      </p>
                    </div>
                    <div className="contact-office-info contact-info">
                      <img src="/assets/imgs/map-icon.svg" alt="Map" />
                      <h3>Branch Office</h3>
                      <p>
                        7-33, Bharadwaj, Bapuji Nagar, Nacharam,
                        Hyderabad-500076.
                      </p>
                    </div>
                    <div className="contact-office-info contact-info">
                      <img src="/assets/imgs/map-icon.svg" alt="Map" />
                      <h3>Branch Office</h3>
                      <p>
                        948, 9th Floor, Corniche Area, Dar Al Salam Tower, Abu
                        Dhabi United Arab Emirates.
                        <br />
                        +971 509 527 442
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      </main>
      <Footer />
    </>
  );
};

export default Contact;
