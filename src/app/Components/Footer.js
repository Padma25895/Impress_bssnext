import React from "react";
import Link from 'next/link';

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
                <Link href="/" className="logo footlogo">
                  <img src="/assets/imgs/logo.png" alt="Logo" />
                </Link>
                <p>
                  We provide the expertise and support to <br />
                  propel your business forward.
                </p>
                <form
                  action="/api/subscribe"
                  method="POST"
                  className="subscribe-form"
                >
                  <div className="input-row mb15">
                    <div className="input-group alert-notification">
                      <div
                        id="alert-message-subscribe"
                        className="alert-msg"
                      ></div>
                    </div>
                  </div>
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
                </form>
                <div className="footer-clients d-flex align-items-center">
                  <div className="footer-client-img">
                    <a href="">
                    <img src="/assets/imgs/youtube.svg" alt="Youtube" /></a>
                  </div>
                  <div className="footer-client-img">
                    <a
                      href="https://www.facebook.com/profile.php?id=100063803320508"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Facebook"
                      title="Facebook"
                    >
                      <img src="/assets/imgs/facebook.png" alt="Facebook" />
                    </a>
                  </div>
                  <div className="footer-client-img">
                    <a href="">
                    <img src="/assets/imgs/insta.png" alt="upwork" /></a>
                  </div>
                  <div className="footer-client-img">
                    <a
                      href="https://x.com/RanjithImpress"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="X"
                      title="X"
                    >
                      <img src="/assets/imgs/twitter.png" alt="X" />
                    </a>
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
                          <Link href="/web-development-company-chennai">Web development</Link>
                        </li>
                        <li>
                          <Link href="/domain-hosting-registration-chennai">Domain & Hosting registration</Link>
                        </li>
                        <li>
                          <Link href="/software-development-company-chennai">POS Software</Link>
                        </li>
                        <li>
                          <Link href="/mobile-app-development-chennai">Mobile App Development</Link>
                        </li>
                        <li>
                          <Link href="/web-design-services-in-chennai">Website design</Link>
                        </li>
                        <li>
                          <Link href="/how-small-businesses-connect-with-customers">Social media promotion</Link>
                        </li>
                        <li>
                          <Link href="/digital-marketing-benefits.php">Investment in marketing</Link>
                        </li>
                      </div>
                      <div className="col-sm-6">
                        <li>
                          <Link href="/logo-design-company-chennai">Logo Designing</Link>
                        </li>
                        <li>
                          <Link href="/seo-company-chennai">SEO</Link>
                        </li>
                        <li>
                          <Link href="/social-media-optimization">Social Media Optimization</Link>
                        </li>
                        <li>
                          <Link href="/social-media-marketing-chennai">Social Media Promotion</Link>
                        </li>
                        <li>
                          <Link href="/email-marketing-chennai">Email Marketing</Link>
                        </li>
                        <li>
                          <Link href="/lead-generation-chennai">Lead Generation</Link>
                        </li>
                        <li>
                          <Link href="/market-research-analysis-chennai.php">Market Research And Analysis</Link>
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
                          <Link href="/">Home</Link>
                        </li>
                        <li>
                          <Link href="/IBSS-Designer">IBSS Designer</Link>
                        </li>
                        <li>
                          <Link href="/web-design-company-chennai">Who We Are</Link>
                        </li>
                        <li>
                          <Link href="/website-design-company-chennai">What We do</Link>
                        </li>
                        <li>
                          <Link href="/affordable-web-design-company">Our Team</Link>
                        </li>
                        <li>
                          <Link href="/good-web-design-company-in-chennai">Website Application</Link>
                        </li>
                        <li>
                          <Link href="/small-business-digital-marketing-strategies">Small business</Link>
                        </li>
                      </div>
                      <div className="col-sm-6">
                        <li>
                          <Link href="/How-much-does-a-website-design-cost">Website Package</Link>
                        </li>
                        <li>
                          <Link href="/google-adwords-company-chennai">Google PPC</Link>
                        </li>
                        <li>
                          <Link href="/print-solution-chennai">Print Solution</Link>
                        </li>
                        <li>
                          <Link href="/portfolio">Portfolio</Link>
                        </li>
                        <li>
                          <Link href="/blog">Blog</Link>
                        </li>
                        <li>
                          <Link href="/career">Career</Link>
                        </li>
                        <li>
                          <Link href="/contact">Contact</Link>
                        </li>
                      </div>
                    </div>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="copyright-area">
          <div className="custom-container">
            <div className="custom-row d-flex align-items-center justify-content-between">
              <ul className="social-links d-flex align-items-center">
                <li>
                  <a
                    href="https://wa.me/+919500069794"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp"
                    title="WhatsApp"
                  >
                    <i className="la la-whatsapp"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.facebook.com/IBSS-355735254839937/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    title="Facebook"
                  >
                    <i className="iconoir-facebook"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://x.com/RanjithImpress"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Twitter"
                    title="Twitter"
                  >
                    <i className="iconoir-twitter"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/company/impressbss-designer/posts/?feedView=all"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    title="LinkedIn"
                  >
                    <i className="iconoir-linkedin"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://in.pinterest.com/ranjithimpress/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Pinterest"
                    title="Pinterest"
                  >
                    <i className="iconoir-pinterest"></i>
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
