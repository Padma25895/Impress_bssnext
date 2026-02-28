'use client'
import React, { useEffect, useState } from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

const blog = () => {
  const [posts, setPosts] = useState([])
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(10)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`/api/blog?page=${page}&limit=${limit}`, { cache: 'no-store' })
        const data = await res.json()
        if (Array.isArray(data?.items)) {
          setPosts(data.items)
          setTotal(Number(data.total || 0))
        } else if (Array.isArray(data)) {
          setPosts(data)
          setTotal(data.length)
        } else {
          setPosts([])
          setTotal(0)
        }
      } catch {
        setPosts([])
        setTotal(0)
      }
    }
    load()
  }, [page, limit])
  return (
    <>
      <Header />
      <main>
        <>
          {/* Blog Hero */}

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
                    <h5 className="section-subtitle">Blog</h5>
                    <h2 className="section-title fade-in">
                      Explore our blog for expert knowledge and inspiration
                    </h2>
                    <p>
                      Stay connected with us by subscribing to our blog updates.
                      By doing so, you'll receive notifications whenever we
                      publish new articles.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* News */}
          <section className="news-area mt-50">
            <div className="custom-container">
              <div className="row">
                <div className="col-sm-9">
                  <div className="news-items align-items-start">
                    {posts.map((p) => (
                      <div key={p.id} className="news-item card-h">
                        <div className="news-img-box">
                          <img
                            src={
                              (p.image || p.imgurl)
                                ? ((p.image || p.imgurl).startsWith('/') || (p.image || p.imgurl).startsWith('http')
                                    ? (p.image || p.imgurl)
                                    : `/assets/dbimg/${p.image || p.imgurl}`)
                                : '/assets/imgs/web.webp'
                            }
                            alt="News"
                          />
                        </div>
                        <div className="news-item-body">
                          <ul className="timeshow">
                            <li>
                              <i className="las la-calendar" /> {p.date || ''}
                            </li>
                            <li>
                              <i className="las la-clock" /> {p.time || ''}
                            </li>
                          </ul>
                            <p className="tagline">
                              <i className="las la-tag" /> {p.tagline || ''}
                            </p>
                          <h1 className="section-title">
                            <a href="#">{p.title}</a>
                          </h1>
                          <p>{p.short_heading || ''}</p>
                          <p>{p.paragraph ? p.paragraph.slice(0, 160) : p.short_desc ? p.short_desc.slice(0, 160) : ''}</p>
                          <a href="#" className="theme-btn">
                            <i className="iconoir-arrow-up-right" />
                          </a>
                        </div>
                      </div>
                    ))}
                    <div className="d-flex align-items-center justify-content-between" style={{ marginTop: 20 }}>
                      <div>
                        <button
                          onClick={() => setPage((p) => Math.max(1, p - 1))}
                          disabled={page === 1}
                          className="theme-btn2"
                          style={{ padding: '8px 16px' }}
                        >
                          Prev
                        </button>
                        <button
                          onClick={() => {
                            const maxPage = Math.max(1, Math.ceil(total / limit))
                            setPage((p) => Math.min(maxPage, p + 1))
                          }}
                          disabled={page >= Math.ceil(total / limit)}
                          className="theme-btn"
                          style={{ padding: '8px 16px', marginLeft: 10 }}
                        >
                          Next
                        </button>
                      </div>
                      <div style={{ fontSize: 14 }}>
                        Page {page} of {Math.max(1, Math.ceil(total / limit))}
                      </div>
                      <div>
                        <select
                          value={limit}
                          onChange={(e) => {
                            setPage(1)
                            setLimit(Number(e.target.value))
                          }}
                          style={{ padding: '8px', borderRadius: 6, border: '1px solid #ddd' }}
                        >
                          <option value={6}>6</option>
                          <option value={10}>10</option>
                          <option value={12}>12</option>
                          <option value={20}>20</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-sm-3 contact-area our-team-box">
                  <div className="contact-infos our-team-body">
                    <div className="contact-infos-inner our-team-body-inner">
                      <div class="our-team-personal-details">
                        <h3 class="name">
                          <span class="icon">
                            <i class="las la-user1">150</i>
                          </span>{" "}
                          Domain Registration
                        </h3>
                        <h3 class="web-design">
                          <span class="icon">
                            <i class="las la-vector-square1">200</i>
                          </span>{" "}
                         Web Hosting
                        </h3>
                        <h3 class="location">
                          <span class="icon">
                            <i class="las la-map-marker1">50</i>
                          </span>{" "}
                         Logo Design
                        </h3>
                        <h3 class="experience">
                          <span class="icon">
                            <i class="lar la-star1">80</i>
                          </span>{" "}
                          SEO
                        </h3>
                        <h3 class="experience">
                          <span class="icon">
                            <i class="lar la-star1">90</i>
                          </span>{" "}
                         Ecommerce
                        </h3>
                      </div>
                      <hr className="mtb-20" />
                      <ul className="contact-social-links">
                        <li>
                          <a href="#">
                            <i className="iconoir-facebook" /> Facebook
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="iconoir-twitter" /> Twitter
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="iconoir-instagram" /> Instagram
                          </a>
                        </li>
                        <li>
                          <a href="#">
                            <i className="iconoir-linkedin" /> linkedin
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Features Section */}
        </>
      </main>
      <Footer />
    </>
  );
};

export default blog;
