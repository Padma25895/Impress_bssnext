"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Carousel from "react-bootstrap/Carousel";
import Marquee from "react-fast-marquee";
import "bootstrap/dist/css/bootstrap.min.css";
import { A11y, Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

export default function Home() {
  const [banners, setBanners] = useState([]);

  useEffect(() => {
    const loadBanners = async () => {
      try {
        const res = await fetch('/api/banner');
        const data = await res.json();
        if (Array.isArray(data.items)) {
          setBanners(data.items);
        }
      } catch (err) {
        console.error('Failed to load banners:', err);
      }
    };
    loadBanners();
  }, []);


  return (
    <>
      <Header />
      <main>
        {/* banner */}
        <Carousel data-bs-theme="dark">
          {banners.filter(b => b.image).map((b, idx) => (
            <Carousel.Item key={b.id || idx}>
              <img
                className="d-block w-100"
                src={
                  (b.image)
                    ? ((b.image).startsWith('/') || (b.image).startsWith('http')
                        ? (b.image)
                        : `/assets/dbimg/${b.image}`)
                    : ''
                }
                alt={b.title || `Slide ${idx + 1}`}
              />
              {b.title ? (
                <Carousel.Caption>
                  <h5>{b.title}</h5>
                </Carousel.Caption>
              ) : null}
            </Carousel.Item>
          ))}
        </Carousel>
        {/* banner */}
        <section className="hero-empowerment-area">
          <div className="custom-container">
            <div className="custom-row align-items-center">
              <div className="hero-empowerment-left-content">
                <h5 className="section-subtitle">EMPOWERMENT</h5>
                <h1 className="section-title fade-in">
                  STATIC, DYNAMIC RESPONSIVE, ECOMMERCE & PORTAL WEBSITES
                </h1>
                <p>
                  If you are searching for a web development company that
                  develops high standard websites at a reasonable price, you are
                  at the right place! We are a web design company in chennai
                  that is ready to serve your website development needs in the
                  mind-boggling way.
                </p>
                <div className="btns-group d-flex">
                  <a href="#" className="theme-btn">
                    Download Brochure
                  </a>
                  <a href="/contact" className="theme-btn2">
                    Let's Talk
                    <i className="iconoir-arrow-up-right"></i>
                  </a>
                </div>
              </div>

              <div className="hero-empowerment-right-content">
                <div className="top-content">
                  <img
                    className="desktop fade-in"
                    src="/assets/imgs/bg1-1.png"
                    alt="Empowerment"
                  />
                  <img
                    className="mobile"
                    src="/assets/imgs/bg1.png"
                    alt="Empowerment"
                  />

                  <div className="experience-box simple-shadow bounce-in">
                    <div className="experience-body d-flex align-items-center">
                      <img src="/assets/imgs/icon1.svg" alt="Icon" />

                      <div className="experience-content d-flex align-items-center">
                        <h1>+8</h1>
                        <p>
                          Years
                          <span>Experience</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bottom-content d-flex">
                  <a
                    href="/contact"
                    className="our-expert-team-box simple-shadow bounce-in delay-2"
                  >
                    <div className="our-expert-team-box-inner d-flex align-items-center">
                      <div className="imgs imgs1 d-flex align-items-center">
                        <img src="/assets/imgs/small-img-4.png" alt="team" />
                        <img src="/assets/imgs/small-img-3.png" alt="team" />
                        <img src="/assets/imgs/small-img-2.png" alt="team" />
                        <img src="/assets/imgs/small-img-1.png" alt="team" />
                      </div>
                      <p>
                        Meet &nbsp;
                        <span>Our Experts</span>
                      </p>
                    </div>
                  </a>

                  <div className="google-reviews-box simple-shadow bounce-in delay-3">
                    <div className="left">
                      <span>Verified by</span>
                      <img src="/assets/imgs/icon2.svg" alt="Google" />
                    </div>
                    <div className="right">
                      <div className="stars d-flex align-items-center">
                        <i className="las la-star"></i>
                        <i className="las la-star"></i>
                        <i className="las la-star"></i>
                        <i className="las la-star"></i>
                        <i className="las la-star"></i>
                      </div>
                      <p>
                        3245 &nbsp;
                        <span>Reviews</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="client-area">
          <div className="clients clients-marquee d-flex align-items-center">
            <Marquee>
              <div className="client-logo simple-shadow">
                <img src="/assets/imgs/client-logo1.svg" alt="Client" />
              </div>
              <div className="client-logo simple-shadow">
                <img src="/assets/imgs/client-logo2.svg" alt="Client" />
              </div>
              <div className="client-logo simple-shadow">
                <img src="/assets/imgs/client-logo3.svg" alt="Client" />
              </div>
              <div className="client-logo simple-shadow">
                <img src="/assets/imgs/client-logo4.svg" alt="Client" />
              </div>
              <div className="client-logo simple-shadow">
                <img src="/assets/imgs/client-logo5.svg" alt="Client" />
              </div>
              <div className="client-logo simple-shadow">
                <img src="/assets/imgs/client-logo2.svg" alt="Client" />
              </div>
              <div className="client-logo simple-shadow">
                <img src="/assets/imgs/client-logo3.svg" alt="Client" />
              </div>
              <div className="client-logo simple-shadow">
                <img src="/assets/imgs/client-logo4.svg" alt="Client" />
              </div>
              <div className="client-logo simple-shadow">
                <img src="/assets/imgs/client-logo5.svg" alt="Client" />
              </div>
              <div className="client-logo simple-shadow">
                <img src="/assets/imgs/client-logo2.svg" alt="Client" />
              </div>
              {/* <div className="client-logo"></div> */}
            </Marquee>
          </div>
        </section>

        <section className="how-we-do-area">
          <div className="custom-container">
            <div className="custom-row">
              <img
                src="/assets/imgs/bg-shape-1.svg"
                alt="Shape"
                className="animation-slide-left how-we-do-bg"
              />
              <div className="how-we-do-left-content">
                <div className="top">
                  <h5 className="section-subtitle">Our Model</h5>
                  <h1 className="section-title">How we do</h1>
                  <p>Save time and money with our powerful method.</p>
                </div>
                <a href="/website-design-company-chennai" className="theme-btn">
                  Learn More
                  <i className="iconoir-arrow-up-right"></i>
                </a>
              </div>
              <div className="how-we-do-right-content">
                <div className="how-we-do-items d-flex align-items-center justify-content-center">
                  <div className="how-we-do-card">
                    <div className="circle-shape"></div>
                    <div className="line-shape"></div>

                    <div className="how-we-do-icon">
                      <img src="/assets/imgs/hwd-icon-1.svg" alt="How we do" />
                    </div>
                    <div className="how-we-do-content">
                      <h4>Brainstroming</h4>
                      <p>Ideas</p>
                    </div>
                  </div>

                  <div className="how-we-do-card">
                    <div className="circle-shape"></div>
                    <div className="line-shape"></div>

                    <div className="how-we-do-icon">
                      <img src="/assets/imgs/hwd-icon-2.svg" alt="How we do" />
                    </div>
                    <div className="how-we-do-content">
                      <h4>Product</h4>
                      <p>Design</p>
                    </div>
                  </div>

                  <div className="how-we-do-card">
                    <div className="circle-shape"></div>
                    <div className="line-shape"></div>

                    <div className="how-we-do-icon">
                      <img src="/assets/imgs/hwd-icon-3.svg" alt="How we do" />
                    </div>
                    <div className="how-we-do-content">
                      <h4>Front-End</h4>
                      <p>Development</p>
                    </div>
                  </div>
                </div>

                <div className="how-we-do-items d-flex align-items-center justify-content-center">
                  <div className="how-we-do-card">
                    <div className="circle-shape"></div>
                    <div className="line-shape"></div>

                    <div className="how-we-do-icon">
                      <img src="/assets/imgs/hwd-icon-4.svg" alt="How we do" />
                    </div>
                    <div className="how-we-do-content">
                      <h4>SEO</h4>
                      <p>Optimization</p>
                    </div>
                  </div>

                  <div className="how-we-do-card">
                    <div className="circle-shape"></div>
                    <div className="line-shape"></div>

                    <div className="how-we-do-icon">
                      <img src="/assets/imgs/hwd-icon-5.svg" alt="How we do" />
                    </div>
                    <div className="how-we-do-content">
                      <h4>Back-End</h4>
                      <p>Development</p>
                    </div>
                  </div>
                </div>

                <div className="how-we-do-items d-flex align-items-center justify-content-center">
                  <div className="how-we-do-card">
                    <div className="circle-shape"></div>
                    <div className="line-shape"></div>

                    <div className="how-we-do-icon">
                      <img src="/assets/imgs/hwd-icon-6.svg" alt="How we do" />
                    </div>
                    <div className="how-we-do-content">
                      <h4>Digital</h4>
                      <p>Marketing</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="service-area">
          <div className="custom-container">
            <div className="service-section-header section-header d-flex align-items-end justify-content-between">
              <div className="left">
                <h5 className="section-subtitle">WHAT WE’RE OFFERING</h5>
                <h1 className="section-title">
                  Dealing in all professional <br />
                  IT services.
                </h1>
              </div>
              <p>
                One fundamental aspect of IT services is infrastructure
                management. This involves the design, implementation, and
                maintenance of the hardware, software, networks, and servers.
              </p>
            </div>

            <div className="services-list d-flex">
              <div className="service-card simple-shadow">
                <img
                  src="/assets/imgs/service-icon-1.svg"
                  alt="Service Icon"
                  className="service-icon"
                />
                <h3>
                  <a href="/web-development-company-chennai">Web development</a>
                </h3>
                <p>
                  A business's website serves as a valuable representation of
                  its identity. The primary objective behind website design is
                  to attract customers who are interested in conducting business
                  and to provide them with a seamless means of understanding
                  your brand's essence.
                </p>
              </div>
              <div className="service-card simple-shadow">
                <img
                  src="/assets/imgs/service-icon-2.svg"
                  alt="Service Icon"
                  className="service-icon"
                />
                <h3>
                  <a href="/software-development-company-chennai">Software Development</a>
                </h3>
                <p>
                  Our team of skilled code developers specializes in providing
                  comprehensive enterprise web application development services,
                  including ERP and CRM solutions. We offer code testing and
                  consultancy services tailored to your specific requirements.
                </p>
              </div>
              {/* <div className="service-card simple-shadow">
                            <img src="/assets/imgs/service-icon-3.svg"
                                alt="Service Icon" className="service-icon" />
                            <h3><a href="/software-development-company-chennai">CRM
                                    Solutions</a></h3>
                            <p>We enhance customer experiences for success.</p>
                        </div> */}
              <div className="service-card simple-shadow">
                <img
                  src="/assets/imgs/service-icon-4.svg"
                  alt="Service Icon"
                  className="service-icon"
                />
                <h3>
                  <a href="/seo-company-chennai">
                    SEO (search engine Optimization)
                  </a>
                </h3>
                <p>
                  Enhancing your website's optimization to secure a prominent
                  position on Google's first page is our area of expertise. This
                  specialized service effectively amplifies your website's
                  traffic, resulting in a higher influx of leads from the online
                  sphere.
                </p>
              </div>
              <div className="service-card simple-shadow">
                {/* <span className="service-badge">Free!</span> */}
                <img
                  src="/assets/imgs/service-icon-5.svg"
                  alt="Service Icon"
                  className="service-icon"
                />
                <h3>
                  <a href="/domain-hosting-registration-chennai">
                    Domain & Hosting Registration
                  </a>
                </h3>
                <p>
                  We offer additional services as part of our web hosting
                  package, which includes dedicated internet servers with
                  complete control. By utilizing our services, you can
                  conveniently access the necessary resources and the necessary
                  power required for your website.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="case-studio-area">
          <div className="custom-container">
            <div className="case-studio-header text-center">
              <h5 className="section-subtitle">CASE STUDIES</h5>
              <h1 className="section-title">Detailing of our products</h1>
            </div>

            <div className="case-studio">
              <ul
                className="nav nav-pills case-studio-tabs"
                id="myTab"
                role="tablist"
              >
                <li className="nav-item">
                  <button
                    className="nav-link active"
                    id="development-tab"
                    data-bs-toggle="tab"
                    href="#development"
                    role="tab"
                    aria-controls="development"
                    aria-selected="true"
                  >
                    Website Development
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className="nav-link"
                    id="woo_commerce-tab"
                    data-bs-toggle="tab"
                    href="#woo_commerce"
                    role="tab"
                    aria-controls="woo_commerce"
                    aria-selected="false"
                  >
                    E - Commerce
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className="nav-link"
                    id="crm_solutions-tab"
                    data-bs-toggle="tab"
                    href="#crm_solutions"
                    role="tab"
                    aria-controls="crm_solutions"
                    aria-selected="false"
                  >
                    Logo Designing
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className="nav-link"
                    id="web_designing-tab"
                    data-bs-toggle="tab"
                    href="#web_designing"
                    role="tab"
                    aria-controls="web_designing"
                    aria-selected="false"
                  >
                    SEO
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className="nav-link"
                    id="it_support-tab"
                    data-bs-toggle="tab"
                    href="#it_support"
                    role="tab"
                    aria-controls="it_support"
                    aria-selected="false"
                  >
                    Mobile Application
                  </button>
                </li>
              </ul>
              <div className="tab-content case-studio-tab-content">
                <div
                  className="tab-pane fade show active"
                  id="development"
                  role="tabpanel"
                  aria-labelledby="development-tab"
                >
                  <div className="case-studio-body d-flex">
                    <div className="left d-flex flex-1">
                      <div className="case-studio-img-card simple-shadow">
                        <a
                          href="https://evereststabilizer.com/"
                          target="_blank"
                          className="case-studio-cat"
                        >
                          Visit Website
                        </a>
                        <img src="/assets/imgs/everest.png" alt="Case Studio" />
                      </div>
                      <div className="case-studio-img-card simple-shadow">
                        <a
                          href="https://cdjlawjournal.com/indexweb.php"
                          target="_blank"
                          className="case-studio-cat"
                        >
                          Visit Website
                        </a>
                        <img src="/assets/imgs/web2.png" alt="Case Studio" />
                      </div>
                    </div>
                    <div className="right">
                      <div className="case-studio-contents service-card card-h">
                        <img src="/assets/imgs/service-icon-1.svg" alt="ICON" />
                        <h3>Development</h3>
                        <p>
                          Software development is a dynamic and rapidly evolving
                          field that plays a pivotal role in shaping the digital
                          landscape we live in today. It encompasses the
                          processes, methodologies, and practices used to
                          design, create, deploy, and maintain software
                          applications and systems.
                        </p>
                        <a href="/web-design-services-in-chennai" className="theme-btn">
                          <i className="iconoir-arrow-up-right"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="woo_commerce"
                  role="tabpanel"
                  aria-labelledby="woo_commerce-tab"
                >
                  <div className="case-studio-body d-flex">
                    <div className="left d-flex flex-1">
                      <div className="case-studio-img-card simple-shadow">
                        <a href="#" className="case-studio-cat">
                          Visit Site Now
                        </a>
                        <img src="/assets/imgs/ecom1.png" alt="Case Studio" />
                      </div>
                      <div className="case-studio-img-card simple-shadow">
                        <a href="#" className="case-studio-cat">
                          Visit Site Now
                        </a>
                        <img src="/assets/imgs/ecom2.png" alt="Case Studio" />
                      </div>
                    </div>
                    <div className="right">
                      <div className="case-studio-contents service-card card-h">
                        <img src="/assets/imgs/service-icon-2.svg" alt="ICON" />
                        <h3>E Commerce</h3>
                        <p>
                          Software development is a dynamic and rapidly evolving
                          field that plays a pivotal role in shaping the digital
                          landscape we live in today. It encompasses the
                          processes, methodologies, and practices used to
                          design, create, deploy, and maintain software
                          applications and systems.
                        </p>
                        <a href="/web-development-company-chennai" className="theme-btn">
                          <i className="iconoir-arrow-up-right"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="crm_solutions"
                  role="tabpanel"
                  aria-labelledby="crm_solutions-tab"
                >
                  <div className="case-studio-body d-flex">
                    <div className="left d-flex flex-1">
                      <div className="case-studio-img-card simple-shadow">
                        <a href="#" className="case-studio-cat">
                          Visit Website
                        </a>
                        <img src="/assets/imgs/logo1.png" alt="Case Studio" />
                      </div>
                      <div className="case-studio-img-card simple-shadow">
                        <a href="#" className="case-studio-cat">
                          Visit Website
                        </a>
                        <img src="/assets/imgs/logo2.png" alt="Case Studio" />
                      </div>
                    </div>
                    <div className="right">
                      <div className="case-studio-contents service-card card-h">
                        <img src="/assets/imgs/service-icon-3.svg" alt="ICON" />
                        <h3>Logo Designing</h3>
                        <p>
                          Software development is a dynamic and rapidly evolving
                          field that plays a pivotal role in shaping the digital
                          landscape we live in today. It encompasses the
                          processes, methodologies, and practices used to
                          design, create, deploy, and maintain software
                          applications and systems.
                        </p>
                        <a href="/logo-design-company-chennai" className="theme-btn">
                          <i className="iconoir-arrow-up-right"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="web_designing"
                  role="tabpanel"
                  aria-labelledby="web_designing-tab"
                >
                  <div className="case-studio-body d-flex">
                    <div className="left d-flex flex-1">
                      <div className="case-studio-img-card simple-shadow">
                        <a href="#" className="case-studio-cat">
                          Visit website Now
                        </a>
                        <img src="/assets/imgs/seo1.png" alt="Case Studio" />
                      </div>
                      <div className="case-studio-img-card simple-shadow">
                        <a href="#" className="case-studio-cat">
                          Visit website Nowt
                        </a>
                        <img src="/assets/imgs/seo2.png" alt="Case Studio" />
                      </div>
                    </div>
                    <div className="right">
                      <div className="case-studio-contents service-card card-h">
                        <img src="/assets/imgs/service-icon-4.svg" alt="ICON" />
                        <h3>SEO</h3>
                        <p>
                          Software development is a dynamic and rapidly evolving
                          field that plays a pivotal role in shaping the digital
                          landscape we live in today. It encompasses the
                          processes, methodologies, and practices used to
                          design, create, deploy, and maintain software
                          applications and systems.
                        </p>
                        <a href="/seo-company-chennai" className="theme-btn">
                          <i className="iconoir-arrow-up-right"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="it_support"
                  role="tabpanel"
                  aria-labelledby="it_support-tab"
                >
                  <div className="case-studio-body d-flex">
                    <div className="left d-flex flex-1">
                      <div className="case-studio-img-card simple-shadow">
                        <a href="#" className="case-studio-cat">
                          Visit Website Now
                        </a>
                        <img src="/assets/imgs/mobile1.png" alt="Case Studio" />
                      </div>
                      <div className="case-studio-img-card simple-shadow">
                        <a href="#" className="case-studio-cat">
                          Visit Website Now
                        </a>
                        <img src="/assets/imgs/mobile2.png" alt="Case Studio" />
                      </div>
                    </div>
                    <div className="right">
                      <div className="case-studio-contents service-card card-h">
                        <img src="/assets/imgs/service-icon-5.svg" alt="ICON" />
                        <h3>Mobile Application</h3>
                        <p>
                          Software development is a dynamic and rapidly evolving
                          field that plays a pivotal role in shaping the digital
                          landscape we live in today. It encompasses the
                          processes, methodologies, and practices used to
                          design, create, deploy, and maintain software
                          applications and systems.
                        </p>
                        <a href="/mobile-app-development-chennai" className="theme-btn">
                          <i className="iconoir-arrow-up-right"></i>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="about-area mt502">
          <div className="custom-container">
            <div className="custom-row justify-content-between align-items-center">
              <div className="left-content">
                <h5 className="section-subtitle">CONSULTING EXCELLENCE</h5>
                <h1 className="section-title">Our Process</h1>
                <p>
                  Our consulting process begins with a thorough assessment of
                  your current IT infrastructure, workflows, and pain points.
                </p>

                <p>
                  We have received positive reviews from small and large
                  branches in Chennai. Our highlights are:
                </p>
                <ul>
                  <li>
                    <i className="icon-check las la-check"></i> Project is
                    completed within a certain period of Time
                  </li>
                  <li>
                    <i className="icon-check las la-check"></i>
                    website will be developed at the best price
                  </li>
                  <li>
                    <i className="icon-check las la-check"></i> 24x7 customers
                    will be answered
                  </li>
                  <li>
                    <i className="icon-check las la-check"></i> Experienced web
                    team.
                  </li>
                </ul>
              </div>

              <div className="right-content">
                <div className="about-timeline">
                  <div className="about-timeline-item">
                    <div className="about-timeline-item-inner">
                      <img
                        src="/assets/imgs/bg-shape-2.svg"
                        alt="Shape"
                        className="line-shape"
                      />
                      <span className="number">01</span>
                      <h3>PLANNING</h3>
                      <p>
                        Understanding what you want out of your site and how you
                        plan to implement it.
                      </p>
                    </div>
                  </div>
                  <div className="about-timeline-item">
                    <div className="about-timeline-item-inner">
                      <img
                        src="/assets/imgs/bg-shape-2.svg"
                        alt="Shape"
                        className="line-shape"
                      />
                      <span className="number">02</span>
                      <h3>DESIGN</h3>
                      <p>
                        We will create a beautiful, affordable website design
                        for your creative marketing project.
                      </p>
                    </div>
                  </div>
                  <div className="about-timeline-item">
                    <div className="about-timeline-item-inner">
                      <img
                        src="/assets/imgs/bg-shape-2.svg"
                        alt="Shape"
                        className="line-shape"
                      />
                      <span className="number">03</span>
                      <h3>DEVELOPMENT</h3>
                      <p>
                        We develop content management systems for clients who
                        need more than just the basics.
                      </p>
                    </div>
                  </div>
                  <div className="about-timeline-item">
                    <div className="about-timeline-item-inner">
                      <img
                        src="/assets/imgs/bg-shape-2.svg"
                        alt="Shape"
                        className="line-shape"
                      />
                      <span className="number">04</span>
                      <h3>LAUNCH</h3>
                      <p>
                        After successful testing, the product is delivered /
                        deployed to the customer for their use.
                      </p>
                    </div>
                  </div>
                  <div className="about-timeline-item">
                    <div className="about-timeline-item-inner">
                      <img
                        src="/assets/imgs/bg-shape-2.svg"
                        alt="Shape"
                        className="line-shape"
                      />
                      <span className="number">05</span>
                      <h3>PROMOTE</h3>
                      <p>
                        We help our customers promote their website to attract
                        the target audience.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="testimonial-area">
          <div className="custom-container">
            <div className="testimonial-slider-wrap">
              <Swiper
                className="testimonial-slider"
                modules={[Autoplay, Navigation]}
                autoplay={{
                  delay: 4000,
                  disableOnInteraction: false,
                }}
                navigation={{
                  nextEl: ".swiper-button-next",
                  prevEl: ".swiper-button-prev",
                }}
                loop={true}
              >
                <SwiperSlide>
                  <div className="testimonial-item">
                    <div className="testimonial-item-body">
                      <img
                        className="animation-slide-right bg-shape"
                        src="/assets/imgs/bg-shape-3.svg"
                        alt="Shape"
                      />
                      <span className="platform-name">
                        <img src="/assets/imgs/icon-linkedin.svg" alt="Icon" />
                      </span>
                      <h1>Client Testimonials</h1>
                      <p>
                        I recently had the pleasure of working with impressbss
                        for the redesign of my company's website, and I am
                        extremely satisfied with the results. The entire
                        process, from initial consultation to the final product,
                        was smooth and professional.
                      </p>
                      <div className="author-box d-flex align-items-center">
                        <img src="/assets/imgs/icon.png" alt="Testimonial" />
                        <div className="author-box-content">
                          <h4>Online Bazaar</h4>
                          {/* <p>Product Designer</p> */}
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="testimonial-item">
                    <div className="testimonial-item-body">
                      <img
                        className="bg-shape"
                        src="/assets/imgs/bg-shape-3.svg"
                        alt="Shape"
                      />
                      <span className="platform-name">
                        <img src="/assets/imgs/icon-linkedin.svg" alt="Icon" />
                      </span>
                      <h1>Client Testimonials</h1>
                      <p>
                        One of the standout features of the website is its
                        robust functionality. Impressbss Web Design Company
                        implemented powerful search and filtering options,
                        allowing job seekers to refine their search based on
                        various criteria such as location, industry, and job
                        type. This has greatly enhanced the user experience,
                        making it convenient for applicants to find relevant job
                        listings quickly.
                      </p>
                      <div className="author-box d-flex align-items-center">
                        <img src="/assets/imgs/icon.png" alt="Testimonial" />
                        <div className="author-box-content">
                          <h4>AJV Cargos</h4>
                          {/* <p>CEO, Sanlab</p> */}
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="testimonial-item">
                    <div className="testimonial-item-body">
                      <img
                        className="bg-shape"
                        src="/assets/imgs/bg-shape-3.svg"
                        alt="Shape"
                      />
                      <span className="platform-name">
                        <img src="/assets/imgs/icon-linkedin.svg" alt="Icon" />
                      </span>
                      <h1>Client Testimonials </h1>
                      <p>
                        From the very beginning, Ibss Web Designing Company took
                        the time to understand my vision and goals for the
                        website. They paid attention to every detail, ensuring
                        that the design reflected the essence of my brand and
                        captured the attention of my target audience. The final
                        product is visually stunning, with a modern and
                        intuitive layout that truly represents my business.
                      </p>
                      <div className="author-box d-flex align-items-center">
                        <img src="/assets/imgs/icon.png" alt="Testimonial" />
                        <div className="author-box-content">
                          <h4>Evermax</h4>
                          {/* <p>Full Stack Developer</p> */}
                        </div>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              </Swiper>

              <div className="swiper-button-prev">
                <i className="iconoir-arrow-left"></i>
              </div>
              <div className="swiper-button-next">
                <i className="iconoir-arrow-right"></i>
              </div>
            </div>
          </div>
        </section>
        <section className="testimonial-area">
          <div className="custom-container">
            <div className="testimonial-slider-wrap">
              <div className="testimonial-slider swiper">
                <div className="swiper-wrapper">
                  <Swiper
                    modules={[Autoplay, Navigation]}
                    autoplay={{
                      delay: 4000,
                      disableOnInteraction: false,
                    }}
                    navigation={true}
                    loop={true}
                  >
                    <SwiperSlide></SwiperSlide>
                    <SwiperSlide></SwiperSlide>
                    <SwiperSlide></SwiperSlide>
                  </Swiper>
                </div>
              </div>

              <div className="swiper-button-prev">
                <i className="iconoir-arrow-left"></i>
              </div>
              <div className="swiper-button-next">
                <i className="iconoir-arrow-right"></i>
              </div>
            </div>
          </div>
        </section>
        <section className="project-area">
          <div className="custom-container">
            <div className="custom-row justify-content-between">
              <div className="project-left-details">
                <h5 className="section-subtitle">PROJECTS</h5>
                <h1 className="section-title">
                  Showcase of our recognized work
                </h1>
                <p>
                  Our collaborative approach ensures that we truly understand
                  our clients unique requirements and challenges.
                </p>
                <ul>
                  <li>
                    <i className="las la-check"></i> Managed Services and
                    Products
                  </li>
                  <li>
                    <i className="las la-check"></i> Flexibility and
                    Adaptability
                  </li>
                  <li>
                    <i className="las la-check"></i> Competitive Advantage
                  </li>
                </ul>
              </div>

              <div className="project-right-slider">
                <div className="project-right-slider-inner">
                  <Swiper
                    modules={[Autoplay, Pagination, Navigation, A11y]}
                    spaceBetween={20}
                    slidesPerView={3}
                    autoplay={{
                      delay: 4000,
                      disableOnInteraction: false,
                    }}
                    navigation={{
                      nextEl: ".swiper-button-next",
                      prevEl: ".swiper-button-prev",
                    }}
                    loop={true}
                    pagination={{ clickable: true }}
                    onSlideChange={() => console.log("slide change")}
                    onSwiper={(swiper) => console.log(swiper)}
                  >
                    <SwiperSlide>
                      <div className="project-item">
                        <div className="project-item-inner">
                          <h2>
                            <a href="/portfolio">
                              Visit Website Now
                            </a>
                          </h2>
                          <img src="/assets/imgs/pr2.avif" alt="Project" />
                        </div>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="project-item">
                        <div className="project-item-inner">
                          <h2>
                            <a href="/portfolio">
                              Visit Website Now
                            </a>
                          </h2>
                          <img src="/assets/imgs/pr3.avif" alt="Project" />
                        </div>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="project-item">
                        <div className="project-item-inner">
                          <h2>
                            <a href="/portfolio">
                              Visit Website Now
                            </a>
                          </h2>
                          <img src="/assets/imgs/pr4.avif" alt="Project" />
                        </div>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="project-item">
                        <div className="project-item-inner">
                          <h2>
                            <a href="/portfolio">
                              Visit Website Now
                            </a>
                          </h2>
                          <img src="/assets/imgs/pr5.webp" alt="Project" />
                        </div>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="project-item">
                        <div className="project-item-inner">
                          <h2>
                            <a href="/portfolio">
                              Visit Website Now
                            </a>
                          </h2>
                          <img src="/assets/imgs/pr6.png" alt="Project" />
                        </div>
                      </div>
                    </SwiperSlide>
                    <SwiperSlide>
                      <div className="project-item">
                        <div className="project-item-inner">
                          <h2>
                            <a href="/portfolio">
                              Visit Website Now
                            </a>
                          </h2>
                          <img src="/assets/imgs/pr1.avif" alt="Project" />
                        </div>
                      </div>
                    </SwiperSlide>
                  </Swiper>
                  <div className="swiper-pagination"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="news-area pd80">
          <div className="custom-container">
            <div className="section-header d-flex align-items-end justify-content-between">
              <div className="left">
                <h5 className="section-subtitle">INTERESTING ARTICLES</h5>
                <h1 className="section-title">
                  Read daily news about <br />
                  startup companies
                </h1>
              </div>
              <p>
                In today's rapidly evolving world, technology is constantly
                shaping the way we live and interact. From artificial
                intelligence and automation to virtual reality, the pace of
                technological advancements is staggering.
              </p>
            </div>

            <div className="sticky-news d-flex card-h">
              <div className="news-content">
                <h5 className="section-subtitle section-subtitle1">
                  Static website
                </h5>
                <h1 className="section-title">
                  <a href="/blog">Static website</a>
                </h1>
                <ul>
                  <li>
                    <i className="las la-check"></i> A static website consists
                    of web pages with fixed content, where the information
                    displayed remains the same until manually updated. Unlike
                    dynamic websites that rely on databases and server-side
                    processing, static websites are built using HTML and CSS,
                    making them simple and lightweight.
                  </li>
                  <li>
                    <i className="las la-check"></i> Fixed Content: The content
                    of a static website remains constant until changes are made
                    manually. This provides stability and consistency, ensuring
                    visitors always find the same information.
                  </li>
                  <li>
                    <i className="las la-check"></i> Easy Maintenance: Since
                    static websites do not rely on complex server-side
                    technologies, they are easier to maintain and update.
                    Changes can be made by editing the HTML files directly.
                  </li>
                  <li>
                    <i className="las la-check"></i> Quick Loading Speed : With
                    no server-side processing involved, static websites load
                    swiftly, enhancing the user experience and reducing bounce
                    rates.
                  </li>
                  <li>
                    <i className="las la-check"></i> Cost-Effective Solution :
                    Static websites require less development time and resources
                    compared to dynamic websites, making them a cost-effective
                    option, especially for small businesses and personal
                    portfolios.
                  </li>
                </ul>
                {/* <a href="/blog" className="theme-btn">
                                <i className="iconoir-arrow-up-right"></i>
                            </a> */}
              </div>
              <div className="news-content">
                <h5 className="section-subtitle section-subtitle1">
                  Dynamic website
                </h5>
                <h1 className="section-title">
                  <a href="/blog">Dynamic website</a>
                </h1>
                <ul>
                  <li>
                    <i className="las la-check"></i> A dynamic website is a
                    website that generates content on the fly, adapting to the
                    user's preferences and input. Unlike static websites that
                    present the same content to all visitors, dynamic websites
                    use various technologies, such as scripting languages (e.g.,
                    PHP, Python, Ruby), to retrieve and display information
                    based on user interactions.
                  </li>
                  <li>
                    <i className="las la-check"></i> Personalization: Dynamic
                    websites can display content tailored to individual users,
                    providing a more engaging and relevant experience.
                  </li>
                  <li>
                    <i className="las la-check"></i> Interactivity: Through
                    forms, surveys, and user-generated content, dynamic websites
                    facilitate two-way communication between the website owner
                    and visitors.
                  </li>
                  <li>
                    <i className="las la-check"></i> Easy Content Management:
                    With content management systems (CMS), website owners can
                    easily update and manage their website's content without
                    extensive technical knowledge.
                  </li>
                  <li>
                    <i className="las la-check"></i> IE-commerce Functionality:
                    Dynamic websites can integrate e-commerce features, enabling
                    businesses to sell products or services directly on their
                    website.
                  </li>
                </ul>
                {/* <a href="/blog" className="theme-btn">
                                <i className="iconoir-arrow-up-right"></i>
                            </a> */}
              </div>
            </div>
            <div className="sticky-news d-flex card-h">
              <div className="news-content">
                <h5 className="section-subtitle section-subtitle1">
                  E-Commerce website
                </h5>
                <h1 className="section-title">
                  <a href="/blog">E-Commerce website</a>
                </h1>
                <ul>
                  <li>
                    {" "}
                    <i className="las la-check"></i> An e-commerce website is an
                    online platform that allows businesses to sell products or
                    services to customers over the internet. It provides a
                    convenient way for consumers to browse, select, and purchase
                    items from the comfort of their homes. Here are some
                    insightful points about e-commerce websites: .
                  </li>

                  <li>
                    <b>Types of e-Commerce website:</b>
                  </li>

                  <li>
                    {" "}
                    <i className="las la-check"></i> 24/7 Availability: Unlike
                    physical stores with fixed operating hours, e-commerce
                    websites are accessible at any time, allowing customers to
                    shop whenever it's convenient for them.
                  </li>

                  <li>
                    {" "}
                    <i className="las la-check"></i> Global Reach: E-commerce
                    websites have a global presence, enabling businesses to
                    reach customers across geographical boundaries. This expands
                    the potential customer base and offers opportunities for
                    international growth.
                  </li>

                  <li>
                    {" "}
                    <i className="las la-check"></i> Product Catalog: E-commerce
                    websites provide a comprehensive product catalog where
                    businesses can showcase their offerings. This catalog can be
                    easily updated and expanded to include new products,
                    ensuring customers have access to the latest options.
                  </li>

                  <li>
                    {" "}
                    <i className="las la-check"></i> Search and Filtering:
                    E-commerce websites often include search and filtering
                    functionalities, allowing customers to quickly find specific
                    products based on their preferences. This saves time and
                    enhances the shopping experience.
                  </li>

                  <li>
                    {" "}
                    <i className="las la-check"></i> Convenient Purchasing:
                    E-commerce websites offer various payment options, such as
                    credit cards, digital wallets, or even cash on delivery,
                    providing convenience and flexibility to customers.
                  </li>

                  <li>
                    {" "}
                    <i className="las la-check"></i> Customer Reviews and
                    Ratings: E-commerce websites often include customer reviews
                    and ratings for products, which help potential buyers make
                    informed decisions. Positive reviews and high ratings build
                    trust and credibility for the business.
                  </li>

                  <li>
                    {" "}
                    <i className="las la-check"></i> Personalization: E-commerce
                    websites can personalize the shopping experience for
                    customers by recommending products based on their browsing
                    history or previous purchases. This enhances customer
                    satisfaction and increases the chances of repeat purchases.
                  </li>

                  <li>
                    {" "}
                    <i className="las la-check"></i> Order Tracking: Once a
                    purchase is made, e-commerce websites typically provide
                    order tracking facilities. Customers can easily monitor the
                    status of their orders, including shipment details and
                    estimated delivery times.
                  </li>

                  <li>
                    {" "}
                    <i className="las la-check"></i> Special Offers and
                    Discounts: E-commerce websites often feature special offers,
                    discounts, or promotional campaigns to attract customers.
                    These can include limited-time sales, bundle deals, or
                    loyalty rewards, creating a sense of urgency and value for
                    shoppers.
                  </li>

                  <li>
                    {" "}
                    <i className="las la-check"></i> Customer Support:
                    E-commerce websites usually offer customer support channels,
                    such as live chat, email, or phone, to address any queries
                    or concerns that customers may have. This ensures a seamless
                    shopping experience and builds trust.
                  </li>
                </ul>
              </div>
            </div>

            <div className="news-items newspagee d-flex align-items-start">
              <div className="news-item card-h w-80">
                {/* <div className="news-img-box">
                <img src="/assets/imgs/dynamic.png" alt="News" />
              </div> */}
                <div className="news-item-body">
                  <h5 className="section-subtitle">WEBSITE REDESIGN</h5>
                  <h1 className="section-title">
                    <a href="/blog">Website redesign:</a>
                  </h1>
                  <ul>
                    <li>
                      {" "}
                      <i className="las la-check"></i> Define your goals:
                      Clearly outline what you want to achieve with your website
                      redesign, such as increasing conversions, improving brand
                      perception, or enhancing user engagement..
                    </li>

                    <li>
                      {" "}
                      <i className="las la-check"></i> Analyze your current
                      website: Identify the strengths and weaknesses of your
                      existing website, including content, design, and
                      functionality. Use analytics tools to gather data on user
                      behavior and preferences.
                    </li>

                    <li>
                      {" "}
                      <i className="las la-check"></i> Create a sitemap: Develop
                      a clear structure for your new website, organizing content
                      and defining navigation paths.
                    </li>

                    <li>
                      {" "}
                      <i className="las la-check"></i> Design and wireframing:
                      Work with a web designer or use design tools to create
                      visual mockups and wireframes that represent the new look
                      and feel of your website.
                    </li>

                    <li>
                      {" "}
                      <i className="las la-check"></i> Content creation and
                      migration: Review your existing content, update it if
                      necessary, and plan for new content. Ensure a smooth
                      transition by mapping out the migration process for your
                      pages.
                    </li>

                    <li>
                      {" "}
                      <i className="las la-check"></i> Development and testing:
                      Convert the design into a functional website using coding
                      languages like HTML, CSS, and JavaScript. Test the website
                      across different browsers and devices for compatibility
                      and responsiveness.
                    </li>

                    <li>
                      {" "}
                      <i className="las la-check"></i> Launch and promotion:
                      Deploy the redesigned website on a live server and
                      implement necessary SEO practices. Announce the launch
                      through your marketing channels to generate buzz and
                      attract visitors.
                    </li>
                  </ul>
                  <a href="/blog" className="theme-btn">
                    <i className="iconoir-arrow-up-right"></i>
                  </a>
                </div>
              </div>
              <div className="news-item card-h w-20">
                {/* <div className="news-img-box">
                <img src="/assets/imgs/news-3.jpg" alt="News" />
              </div> */}
                <div className="news-item-body">
                  <h5 className="section-subtitle">WEBSITE MAINTENANCE</h5>
                  <h1 className="section-title">
                    <a href="/blog">Website Maintenance</a>
                  </h1>
                  <ul>
                    <li>
                      <i className="las la-check"></i> Website Maintenance means
                      you need to update your site regularly. We update your
                      site content to impress your customers, and we often think
                      of updating your business. With this, you can realize some
                      benefits to your website's first business by website
                      renewal. Web design for good business paves the way for
                      good business.
                    </li>
                    <li>
                      <i className="las la-check"></i> We connect with your
                      business platform as a good web design partner and we will
                      serve you as work units through the websites you plan to
                      transfer to your company
                    </li>
                  </ul>
                  <a href="/blog" className="theme-btn">
                    <i className="iconoir-arrow-up-right"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="feature-area">
          <div className="custom-container">
            <div className="custom-row align-items-center">
              <div className="feature-left d-flex">
                <div className="feature-img-card">
                  <h3>
                    Start your <br />
                    project from <br />
                    your pocket.
                  </h3>
                  <img src="/assets/imgs/feature-img-1.png" alt="Feature" />
                </div>
                <div className="feature-img-card">
                  <h3>
                    Available on <br />
                    all responsive <br />
                    devices.
                  </h3>
                  <img src="/assets/imgs/feature-img-2.png" alt="Feature" />
                </div>
              </div>

              <div className="feature-right">
                <div className="feature-content">
                  <h5 className="section-subtitle">FEATURED PRODUCT</h5>
                  <h1 className="section-title">
                    Seamless productivity with our new app
                  </h1>
                  <p>
                    Download Slack and experience a new era of organization and
                    accomplishment.
                  </p>
                  <ul>
                    <li>
                      <i className="las la-check"></i> PPD Development
                    </li>
                    <li>
                      <i className="las la-check"></i> Easy to Use
                    </li>
                  </ul>
                  <div className="btns-group">
                    <a href="#" className="theme-simple-btn">
                      <i className="lab la-apple"></i>
                      Get it on App Store
                    </a>
                    <a href="#" className="theme-simple-btn">
                      <i className="lab la-google-play"></i>
                      Get it on Play Store
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="contact-area pd80">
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
                  <form action="#!" method="POST" className="contact-form">
                    <div className="input-row">
                      <div className="input-group">
                        <label for="first_name">First Name</label>
                        <input
                          id="first_name"
                          type="text"
                          name="first_name"
                          placeholder="First Name"
                        />
                      </div>
                      {/* <div className="input-group">
                                            <label for="last_name">Last
                                                Name</label>
                                            <input id="last_name" type="text"
                                                name="last_name"
                                                placeholder="Last Name" />
                                        </div> */}
                    </div>
                    <div className="input-row">
                      <div className="input-group">
                        <label for="email">Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          placeholder="Your Email"
                        />
                      </div>
                    </div>
                    <div className="input-row">
                      <div className="input-group phone-number1">
                        {/* <select className="number-prefix">
                                                <option value="uk">UK</option>
                                                <option value="us">US</option>
                                            </select> */}
                        <label for="phone_number">Phone Number</label>
                        <input
                          id="phone_number"
                          type="text"
                          name="phone_number"
                          placeholder="Your Number"
                        />
                      </div>
                      {/* <div className="input-group">
                                            <label for="country">Country</label>
                                            <input type="text" id="homeland"
                                                name="country"
                                                placeholder="Your Country" />
                                        </div> */}
                    </div>
                    <div className="input-row">
                      <div className="input-group">
                        <label for="message">Message</label>
                        <textarea
                          name="message"
                          id="message"
                          placeholder="Leave us a message...."
                        ></textarea>
                      </div>
                    </div>
                    <div className="input-row">
                      <div className="input-group input-checkbox">
                        <input type="checkbox" id="privacy_policy_accept" />
                        <label for="privacy_policy_accept">
                          You agree to our <a href="#">terms and conditions.</a>
                        </label>
                      </div>
                    </div>

                    <div className="input-row">
                      <div className="input-group">
                        <button id="submit" className="theme-btn">
                          Get Started
                        </button>
                      </div>
                    </div>
                    <div className="input-row">
                      <div className="input-group alert-notification">
                        <div id="alert-message" className="alert-msg"></div>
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
                  {/* <div className="contact-info">
                                    <img src="/assets/imgs/support-icon.svg"
                                        alt="Support" />
                                    <h3>Support</h3>
                                    <p>
                                    +91 73959 37958 
                                    </p>
                                </div> */}
                  <div className="contact-office-info contact-info">
                    <img src="/assets/imgs/map-icon.svg" alt="Map" />
                    <h3>Head Office</h3>
                    <p>
                      No.27A,NT Patel Road,Nerkundram, Koyambedu Chennai - Land
                      Mark : (Near MGR University)
                    </p>
                  </div>
                  <div className="contact-office-info contact-info">
                    <img src="/assets/imgs/map-icon.svg" alt="Map" />
                    <h3>Branch Office</h3>
                    <p>
                      7-33, Bharadwaj, Bapuji Nagar, Nacharam, Hyderabad-500076.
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
      </main>
      <Footer />
    </>
  );
}
