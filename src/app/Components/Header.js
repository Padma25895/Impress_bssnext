"use client";
import Link from 'next/link';
import Image from 'next/image';
import SocialSideLinks from "./SocialSideLinks";


const Header = () => {
  return (
    <div>
      <SocialSideLinks />
      <div className="header-bar">
        <div className="custom-container">
          <div className="header-bar-body d-flex align-items-center justify-content-between">
            <div className="left">
              <div className="phone-number">
                Mail Us
                <i className="iconoir-arrow-up-right"></i>&nbsp;
                <a href="mailto:admin@impressbss.com ">admin@impressbss.com</a>
              </div>
            </div>
            <div className="right">
              <p className='careermar'>
                <span>
                  <Image src="/assets/imgs/job.png" alt="" width={18} height={18} /> &nbsp;
                <Link href="/career">Career</Link>
                </span>
               
                Call Us
                <i className="iconoir-arrow-up-right"></i>&nbsp;
                <a href="tel:9500069794"> +91 95000 69794 </a> /{" "}
                <a href="tel:9500073236 ">+91 95000 73236</a>
              </p>

            </div>
          </div>
        </div>
      </div>
      <header className="header-area header-2">
        <div className="custom-container">
          <div className="custom-row align-items-center justify-content-between">
            <div className="header-left d-flex align-items-center">
              <Link href="/" className="logo">
                {" "}
                <img src="/assets/imgs/logo.png" alt="Logo" />
              </Link>

              <div className="header-left-right">
                <a href="/contact" className="theme-btn">
                  Contact Us
                </a>
                <span className="menu-bar">
                  <i className="las la-bars"></i>
                </span>
              </div>

              <nav className="navbar-wrapper">
                <span className="close-menu-bar">
                  <i className="las la-times"></i>
                </span>
                <ul>
                  <li>
                    <Link href="/">Home</Link>
                  </li>
                  <li className="dropdown-menu-item">
                    <Link href="">About Us</Link>
                    <span className="dropdown-menu-item-icon">
                      <i className="las la-angle-down"></i>
                    </span>
                    <ul className="dropdown-menu">
                      <li>
                        <Link href="/IBSS-Designer">IBSS Designer</Link>
                      </li>
                      <li>
                        <Link href="/web-design-company-chennai"> Who We Are</Link>
                      </li>
                      <li>
                        <Link href="/website-design-company-chennai"> What We do</Link>
                      </li>
                      <li>
                        <Link href="/affordable-web-design-company"> Our Team</Link>
                      </li>
                      <li>
                        <Link href="/How-much-does-a-website-design-cost">Website Package</Link>
                      </li>
                      <li>
                        <Link href="/good-web-design-company-in-chennai">Website Application</Link>
                      </li>
                    </ul>
                  </li>
                  <li className="mega-menu-item">
                    <Link href="/web-development-company-chennai">IT Solutions</Link>
                    <span className="dropdown-menu-item-icon">
                      <i className="las la-angle-down"></i>
                    </span>
                    <div className="mega-menu mega-menu-company">
                      <div className="mega-menu-inner">
                        <div className="custom-container d-flex">
                          <div className="left">
                            <div className="mega-menu-link-wrap d-flex justify-content-between">
                              <div className="mega-menu-link">
                                {/* <h3>Get Started</h3> */}
                                <ul>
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
                                </ul>
                              </div>

                              <div className="mega-menu-links d-flex">
                                <div className="mega-menu-link">
                                  {/* <h3>Company</h3> */}
                                  <ul>
                                    
                                  <li>
                                    <Link href="/web-design-services-in-chennai">Website design</Link>
                                  </li>
                                  <li>
                                    <Link href="/how-small-businesses-connect-with-customers">Social media promotion</Link>
                                  </li>
                                  <li>
                                    <Link href="/digital-marketing-benefits.php">Investment in marketing</Link>
                                  </li>
                                  <li>
                                    <Link href="/small-business-digital-marketing-strategies">Small business</Link>
                                  </li>
                                  </ul>
                                </div>
                              </div>
                            </div>

                            <div className="mega-meu-footer d-flex align-items-center justify-content-between w-full">
                              <ul className="mega-menu-social d-flex align-items-center">
                                <li>
                                  <Link href="#">
                                    <i className="iconoir-dribbble"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link href="#">
                                    <i className="iconoir-twitter"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link href="#">
                                    <i className="iconoir-instagram"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link href="#">
                                    <i className="iconoir-linkedin"></i>
                                  </Link>
                                </li>
                              </ul>

                              <p>
                                Promote your business with us ?{" "}
                                <Link href="/contact">Contact Us</Link>
                              </p>
                            </div>
                          </div>
                          <div className="right">
                            <div className="mega-menu-ads">
                              <img
                                src="/assets/imgs/webdevelop.svg"
                                alt="Iphone"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li className="mega-menu-item1">
                    <Link href="/logo-design-company-chennai">Logo Designing</Link>
                  </li>
                  <li className="mega-menu-item">
                    <Link href="/seo-company-chennai">Marketing</Link>
                    <span className="dropdown-menu-item-icon">
                      <i className="las la-angle-down"></i>
                    </span>
                    <div className="mega-menu mega-menu-company">
                      <div className="mega-menu-inner">
                        <div className="custom-container d-flex">
                          <div className="left">
                            <div className="mega-menu-link-wrap d-flex justify-content-between">
                              <div className="mega-menu-link">
                                {/* <h3>Get Started</h3> */}
                                <ul>
                                  <li>
                                    <Link href="/seo-company-chennai">Search Engine Optimization</Link>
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
                                </ul>
                              </div>

                              <div className="mega-menu-links d-flex">
                                <div className="mega-menu-link">
                                  {/* <h3>Company</h3> */}
                                  <ul>
                                    
                                  <li>
                                    <Link href="/lead-generation-chennai">Lead Generation</Link>
                                  </li>
                                  <li>
                                    <Link href="/market-research-analysis-chennai.php">Market Research And Analysis</Link>
                                  </li>
                                  <li>
                                    <Link href="/google-adwords-company-chennai">Google PPC</Link>
                                  </li>
                                  <li>
                                    <Link href="/print-solution-chennai"> Print Solution</Link>
                                  </li>
                                  </ul>
                                </div>
                              </div>
                            </div>

                            <div className="mega-meu-footer d-flex align-items-center justify-content-between w-full">
                              <ul className="mega-menu-social d-flex align-items-center">
                                <li>
                                  <Link href="#">
                                    <i className="iconoir-dribbble"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link href="#">
                                    <i className="iconoir-twitter"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link href="#">
                                    <i className="iconoir-instagram"></i>
                                  </Link>
                                </li>
                                <li>
                                  <Link href="#">
                                    <i className="iconoir-linkedin"></i>
                                  </Link>
                                </li>
                              </ul>

                              <p>
                                Promote your business with us ?{" "}
                                <Link href="/contact">Contact Us</Link>
                              </p>
                            </div>
                          </div>
                          <div className="right">
                            <div className="mega-menu-ads dmgif">
                              <img
                                src="/assets/imgs/dm.gif"
                                alt="Iphone"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                  <li>
                    <Link href="/portfolio">Portfolio</Link>
                  </li>
                  <li>
                    <Link href="/blog">Blog</Link>
                  </li>
                  <li>
                    <Link href="/contact">Contact</Link>
                  </li>
                </ul>
              </nav>
            </div>
            <div className="header-right">
              <div className="header-contact-info d-flex align-items-center">
                <a href="/contact" className="theme-btn">
                  Get a Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
