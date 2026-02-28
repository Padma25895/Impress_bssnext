import React from "react";

const Footer = () => {
  return (
    <div>
      <footer className="footer-area">
        <img
          src="/assets/imgs/bg-shape-4.svg"
          alt="Shape"
          className="animation-slide-right bg-shape"
        />
        <div className="footer-top">
          <div className="custom-container">
            <div className="custom-row align-items-end justify-content-between">
              <div className="left-content ">
                <a href="/" className="logo footlogo">
                  <img src="/assets/imgs/logo.png" alt="Logo" />
                </a>
                <p>
                  We provide the expertise and support to <br />
                  propel your business forward.
                </p>
                <form
                  action="https://wpriverthemes.com/HTML/synck/assets/mail/subscribe.php"
                  method="POST"
                  className="subscribe-form"
                >
                  <div className="subscribe-box d-flex">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter Your Email"
                    />
                    <button id="submit2" className="theme-btn">
                      Get Started
                    </button>
                  </div>
                  <div className="input-row">
                    <div className="input-group alert-notification">
                      <div
                        id="alert-message-subscribe"
                        className="alert-msg"
                      ></div>
                    </div>
                  </div>
                </form>
                <div className="footer-clients d-flex align-items-center">
                  <div className="footer-client-img">
                    <img src="/assets/imgs/youtube.svg" alt="Youtube" />
                  </div>
                  <div className="footer-client-img">
                    <img src="/assets/imgs/facebook.png" alt="webflow" />
                  </div>
                  <div className="footer-client-img">
                    <img src="/assets/imgs/insta.png" alt="upwork" />
                  </div>
                  <div className="footer-client-img">
                    <img src="/assets/imgs/twitter.png" alt="shopify" />
                  </div>
                </div>
              </div>

              <div className="right-content">
                <div className="right-content-inner">
                  <h2>Let’s get started on something great</h2>
                  <p>
                    Our team of IT experts looks forward to meeting with you{" "}
                    <br />
                    and providing valuable insights tailored to your business.
                  </p>
                  <a href="/contact" className="theme-btn">
                    Get an appointment now
                  </a>

                  <div className="footer-experience d-flex align-items-center">
                    <div className="footer-experience-item">
                      <h1>
                        2 <span>Mins</span>
                      </h1>
                      <p>Response Time</p>
                    </div>
                    <div className="footer-experience-item">
                      <h1>99%</h1>
                      <p>Client Satisfaction</p>
                    </div>
                    <div className="footer-experience-item">
                      <h1>
                        8+ <span>Years</span>
                      </h1>
                      <p>Field Experience</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="custom-container">
            <div className="custom-row">
              <div className="footer-all-links-wrap1 justify-content-between d-flex">
                <div className="footer-links">
                  <h3>Services</h3>
                  <ul>
                    <div className="row">
                      <div className="col-sm-6">
                        <li>
                          <a href="service-details.html">Logo designing</a>
                        </li>
                        <li>
                          <a href="service-details.html">Domain Registration</a>
                        </li>
                        <li>
                          <a href="service-details.html">
                            Social Media marketing
                          </a>
                        </li>
                        <li>
                          <a href="service-details.html">Business Analysis </a>
                        </li>
                        <li>
                          <a href="service-details.html">Web Developement</a>
                        </li>
                      </div>
                      <div className="col-sm-6">
                        <li>
                          <a href="service-details.html">POS software</a>
                        </li>
                        <li>
                          <a href="service-details.html">SEO</a>
                        </li>
                        <li>
                          <a href="service-details.html">Lead Generation</a>
                        </li>
                        <li>
                          <a href="service-details.html">Email Marketing</a>
                        </li>
                        <li>
                          <a href="service-details.html">Google PPC</a>
                        </li>
                      </div>
                    </div>
                  </ul>
                </div>
                <div className="footer-links">
                  <h3>Company</h3>
                  <ul>
                    <div className="row">
                      <div className="col-sm-6">
                        <li>
                          <a href="blog.html">Home</a>
                        </li>
                        <li>
                          <a href="about.html">IBSS Designer</a>
                        </li>
                        <li>
                          <a href="partner.html">Services</a>
                        </li>
                        <li>
                          <a href="career.html">Website Development</a>
                        </li>
                        <li>
                          <a href="event.html">Testmonial</a>
                        </li>
                      </div>
                      <div className="col-sm-6">
                        <li>
                          <a href="team.html">Contact</a>
                        </li>
                        <li>
                          <a href="team.html">Career</a>
                        </li>
                        <li>
                          <a href="team.html">Blog</a>
                        </li>
                        <li>
                          <a href="team.html">Business-interact</a>
                        </li>
                        <li>
                          <a href="team.html">Social-Media</a>
                        </li>
                      </div>
                    </div>
                  </ul>
                </div>
                {/* <div className="footer-links">
                  <h3>Product</h3>
                  <ul>
                    <li>
                      <a href="case-studie.html">Case Studies </a>
                    </li>
                    <li>
                      <a href="pricing.html">Our Pricing</a>
                    </li>
                    <li>
                      <a href="feature.html">Features</a>
                    </li>
                    <li>
                      <a href="overview.html">Overview</a>
                    </li>
                    <li>
                      <a href="new-release.html">New Releases</a>
                    </li>
                    <li>
                      <a href="solution.html">Solutions</a>
                    </li>
                  </ul>
                </div> */}
                {/* <div className="footer-links">
                  <h3>Our Fields</h3>
                  <ul>
                    <li>
                      <a href="our-field-details.html">Healthcare</a>
                    </li>
                    <li>
                      <a href="our-field-details.html">Banks</a>
                    </li>
                    <li>
                      <a href="our-field-details.html">Logistics</a>
                    </li>
                    <li>
                      <a href="our-field-details.html">Supermarkets</a>
                    </li>
                    <li>
                      <a href="our-field-details.html">Industries</a>
                    </li>
                    <li>
                      <a href="our-field-details.html">Hotels</a>
                    </li>
                  </ul>
                </div>
                <div className="footer-links">
                  <h3>Legal</h3>
                  <ul>
                    <li>
                      <a href="#">Licenses</a>
                    </li>
                    <li>
                      <a href="#">Settings</a>
                    </li>
                    <li>
                      <a href="#">Cookies</a>
                    </li>
                    <li>
                      <a href="#">Document</a>
                    </li>
                    <li>
                      <a href="#">Terms</a>
                    </li>
                    <li>
                      <a href="#">Privacy</a>
                    </li>
                  </ul>
                </div> */}
              </div>

              {/* <div className="footer-contact-info">
                <div className="footer-contact-info-item">
                  <h4>Phone</h4>
                  <p>
                    <a href="tel:+1-455-1482-236">+1-455-1482-236</a>
                    <br />
                    <a href="tel:+1-938-740-75556">+1-938-740-7555</a>
                  </p>
                </div>
                <div className="footer-contact-info-item">
                  <h4>Mail</h4>
                  <p>
                    <a href="mailto:bluebase@mail.com">bluebase@mail.com</a>
                    <br />
                    <a href="mailto:mandrodio@mail.com">mandrodio@mail.com</a>
                  </p>
                </div>
              </div> */}
            </div>
          </div>
        </div>

        <div className="copyright-area">
          <div className="custom-container">
            <div className="custom-row d-flex align-items-center justify-content-between">
              <ul className="social-links d-flex align-items-center">
                <li>
                  <a href="#">
                    <i className="iconoir-facebook"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="iconoir-twitter"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="iconoir-instagram"></i>
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="iconoir-linkedin"></i>
                  </a>
                </li>
              </ul>

              <p>
                &copy; 2024, IBSS. All rights reserved{" "}
                {/* <a href="https://themeforest.net/user/wordpressriver/portfolio">
                  WordpressRiver
                </a> */}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
