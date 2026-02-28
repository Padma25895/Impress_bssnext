'use client'
import React, { useState, useEffect } from 'react'
import Footer from '../Components/Footer'
import Header from '../Components/Header'

const Portfolio = () => {
  const [webPortfolio, setWebPortfolio] = useState([]);
  const [logoPortfolio, setLogoPortfolio] = useState([]);

  useEffect(() => {
    const fetchWebPortfolio = async () => {
      try {
        const res = await fetch('/api/web_portfolio');
        const data = await res.json();
        if (Array.isArray(data.items)) {
          setWebPortfolio(data.items);
        }
      } catch (error) {
        console.error('Failed to fetch web portfolio:', error);
      }
    };

    const fetchLogoPortfolio = async () => {
      try {
        const res = await fetch('/api/logo');
        const data = await res.json();
        if (Array.isArray(data.items)) {
          setLogoPortfolio(data.items);
        }
      } catch (error) {
        console.error('Failed to fetch logo portfolio:', error);
      }
    };

    fetchWebPortfolio();
    fetchLogoPortfolio();
  }, []);

  return (
    <>
    <Header />
    <main>
        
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
                    <h5 className="section-subtitle">Portfolio</h5>
                    <h2 className="section-title fade-in">
                      Where Ideas Turn Into Digital Reality
                    </h2>
                    <p>
                     Take a look at our diverse portfolio of custom-designed websites built for performance and growth. Every project tells a story of collaboration, creativity, and measurable success.
                    </p>
                  </div>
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
              </ul>
              <div className="tab-content case-studio-tab-content">
                <div
                  className="tab-pane fade show active"
                  id="development"
                  role="tabpanel"
                  aria-labelledby="development-tab"
                >
                  <div className="case-studio-body">
                    <div className="row">
                      {webPortfolio.map(item => (
                        <div key={item.id} className="col-sm-4">
                          <div className="case-studio-img-card simple-shadow">
                          <a
                            href={item.imgurl}
                            target="_blank"
                            className="case-studio-cat"
                          >
                            <h6>{item.title}</h6>
                          </a>
                          <img src={`/assets/dbimg/portfolio/${item.image}`} alt={item.title} />
                        </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="crm_solutions"
                  role="tabpanel"
                  aria-labelledby="crm_solutions-tab"
                >
                  <div className="case-studio-body logobody">
                    <div className="row">
                      {logoPortfolio.map(item => (
                        <div key={item.id} className="col-sm-4">
                          <div className="case-studio-img-card simple-shadow">
                          <div className="case-studio-cat">
                            <h6>{item.title}</h6>
                          </div>
                          <img src={`/assets/dbimg/logo/${item.image}`} alt={item.title} />
                        </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
    </main>
    <Footer />
    </>
  )
}

export default Portfolio