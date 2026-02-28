'use client'
import React, { useState } from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

const Career = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    job_description: '',
    experience: '',
    resume: null,
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    if (e.target.name === 'resume') {
      setFormData({ ...formData, resume: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    const data = new FormData();
    for (const key in formData) {
      data.append(key, formData[key]);
    }

    try {
      const res = await fetch('/api/career', {
        method: 'POST',
        body: data,
      });

      if (res.ok) {
        setStatus('Application submitted successfully!');
        setFormData({
          name: '',
          email: '',
          phone: '',
          job_description: '',
          experience: '',
          resume: null,
        });
      } else {
        setStatus('Failed to submit application.');
      }
    } catch (error) {
      setStatus('An error occurred.');
    }
  };

  return (
    <div>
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
                    <h5 className="section-subtitle">Career</h5>
                    <h2 className="section-title fade-in">
                      Build Your Career With Us
                    </h2>
                    <p>At Impress BSS, we believe our people are our greatest strength. We are always looking for passionate, talented, and motivated individuals who are ready to grow with us.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        <div className="container" style={{ marginTop: '50px', marginBottom: '50px' }}>
          <div className="row justify-content-center">
            <div className="col-md-8">
              <h1 className="text-center">Career</h1>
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
                  style={{ marginTop: '20px' }}
                >
                  {status}
                </div>
              )}
              <form onSubmit={handleSubmit} style={{ marginTop: '30px', padding: '25px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', borderRadius: '8px' }}>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">*Email</label>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="phone" className="form-label">Phone</label>
                  <input
                    type="text"
                    className="form-control"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="job_description" className="form-label">Job Description</label>
                  <textarea
                    className="form-control"
                    id="job_description"
                    name="job_description"
                    rows="4"
                    value={formData.job_description}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <div className="mb-3">
                  <label htmlFor="experience" className="form-label">Experience</label>
                  <select
                    className="form-select"
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                  >
                    <option value="">Please Select</option>
                    <option value="fresher">Fresher</option>
                    <option value="1-2 years">1-2 Years</option>
                    <option value="3-5 years">3-5 Years</option>
                    <option value="5+ years">5+ Years</option>
                  </select>
                </div>
                <div className="mb-3">
                  <label htmlFor="resume" className="form-label">Upload Resume (Less than 1MB)</label>
                  <input
                    type="file"
                    className="form-control"
                    id="resume"
                    name="resume"
                    onChange={handleChange}
                    accept=".pdf,.doc,.docx"
                    required
                  />
                </div>
                <button type="submit" className="btn btn-dark">Send Now</button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Career;