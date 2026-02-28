import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'

const logodesign = () => {
  return (
    <>
    <Header />
    <main>
      
    <div className="webdevelop">
      {/* HERO SECTION */}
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
                <h5 className="section-subtitle">Branding</h5>
                <h1 className="section-title fade-in">
                  Logo Design Company Chennai
                </h1>
                <p>
                  2 to 4 seconds – Generally, Logos have only this much of time to
                  grab the attention of people. A Logo portrays the strength of
                  your brand and becomes the identity of your business.
                </p>
                <a href="contact.html" className="theme-btn">
                  Contact us and get a free quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <section className="company-service-area">
        <div className="custom-container">
          <div className="hero-service-about">
            <div className="hero-service-about-body p-0 row">
              <div className="col-sm-12">
                <p>
                  A Logo portrays the strength of your brand. Many brands use
                  only their Logo to represent the company. Visa, MasterCard,
                  Maestro, and Paytm are examples where the Logo itself works as
                  the brand identity.
                  <br />
                  <br />
                  When you build the reputation of your company, your Logo
                  design sticks in the minds of customers. For startups, a Logo
                  builds trust, because companies without Logos are often
                  perceived as unreliable.
                </p>

              </div>

              <div className="col-sm-7">
                <div className="box-web1">
                  <br />
                <h3>Why Logos Matter</h3>
                  <p>
                    ♦&nbsp;&nbsp;A Logo brings trust among customers.
                    <br />
                    <br />
                    ♦&nbsp;&nbsp;A creative Logo defines your services and vision.
                    <br />
                    <br />
                    ♦&nbsp;&nbsp;A perfect Logo has unique design and strong
                    recall value.
                    <br />
                    <br />
                    ♦&nbsp;&nbsp;Poor Logos go unnoticed and can even be mocked
                    by customers.
                  </p>
                </div>
              </div>

              <div className="col-sm-5">
                <img
                  src="../assets/imgs/web-development-company-in-chennai-11.png"
                  className="mb-0"
                  alt="Logo Design"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT LOGO DESIGN */}
      <section className="about-service3-area p-5 about-service3-style-2">
        <div className="custom-container">
          <h1 className="section-title">
            IBSS as a Logo Design Company in Chennai
          </h1>
          <div className="custom-row align-items-center">
            <div className="img-box seo2">
              <img
                src="../assets/imgs/seo-2.png"
                alt="Logo Design Services"
              />
            </div>

            <div className="content-box">
              <p>
                The second step in branding, after choosing a company name, is
                Logo design. Branding is crucial for business success. We are a
                logo design company in Chennai that designs remarkable and
                creative Logos using modern technology and fresh strategies.
              </p>
              <p>
                Our Logo designers carefully convey your business message,
                whether it is your vision, mission, or brand values. We design
                high-quality Logos that communicate clearly with your customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES LIST */}
      <section className="contact-area mt-5">
        <div className="custom-container">
          <div className="custom-row">
            <div className="contact-experience">
              <ul>
                <li><h3>web Development Services</h3></li>
                <li><p>Static Website Design Chennai</p></li>
                <li><p>Dynamic Website Design Chennai</p></li>
                <li><p>Ecommerce Website Development</p></li>
                <li><p>Small Business Website Design</p></li>
                <li><p>CMS Web Design Services Chennai</p></li>
              </ul>
            </div>

            <div className="contact-experience">
              <ul>
                <li><h3>Digital Marketing</h3></li>
                <li><p>Seo Specialist Chennai</p></li>
                <li><p>SEM Lead Generation Chennai</p></li>
                <li><p>Email Marketing</p></li>
                <li><p>BPO Marketing in Chennai</p></li>
              </ul>
            </div>

            <div className="contact-experience">
              <ul>
                <li><h3>Brand Promotion</h3></li>
                <li><p>Logo Design Services Chennai</p></li>
                <li><p>Brochure Design Services Chennai</p></li>
                <li><p>Pamphlet Design Services Chennai</p></li>
                <li><p>Visiting Cards Design</p></li>
                <li><p>Poster Design Services Chennai</p></li>
              </ul>
            </div>

            <div className="contact-experience">
              <ul>
                <li><h3>IT solutions</h3></li>
                <li><p>Mobile Apps Development Chennai</p></li>
                <li><p>PHP Development Company Chennai</p></li>
                <li><p>Android Apps Development Chennai</p></li>
                <li><p>POS Software</p></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="company-service-area">
        <div className="custom-container">
          <div className="hero-service-about">
            <div className="section-header">
              <h3 className="section-subtitle">
                Want to get your project done by us?
              </h3>
            </div>
            <div className="hero-service-about-body">
              <p>
                We have worked with over 200 clients across India and abroad.
                Contact us and become our client. We are just a few clicks away.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
    </main>
    <Footer />
    </>
  )
}

export default logodesign
