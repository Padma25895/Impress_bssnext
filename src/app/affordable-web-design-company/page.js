import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'

const ourteam
 = () => {
  return (
    <>
    <Header />
    <main>
        
        <section class="hero-service-wrap hero-section-wrap hero-career-wrap hero-event-wrap">
            <div class="hero-section-content-wrap">
                <img src="../assets/imgs/bg-shape-1.svg" alt="Shape" class="animation-slide-left bg-shape slide-left"/>
                <div class="custom-container">
                    <div class="hero-portfolio-body">
                        <div class="hero-section-content text-center">
                            <h5 class="section-subtitle">Team</h5>
                            <h1 class="section-title fade-in">Our Team</h1>
                            <p>All our employees are creative, energetic, and talented. They generate fresh and innovative ideas for our clients’ projects.</p>
                            <p>We have experts in our team. And, they know how to execute quality projects in an organized manner and deliver them on time. They have always pleased our clients with excellent results.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <section class="event-area">
            <div class="custom-container">
                {/* <div class="section-header">
                    <h5 class="section-subtitle">OUR COMPANY EVENTS</h5>
                    <h1 class="section-title">Upcoming Events</h1>
                    <p>Event management can be a complex undertaking.</p>
                </div> */}

                <div class="news-items align-items-start">

                    <div class="news-item event-card card-h">
                        <div class="news-img-box">
                            <img src="../assets/imgs/mar.jpeg" alt="Event"/>
                        </div>
                        <div class="news-item-body">
                            <h1 class="section-title">
                                Marketing Team
                            </h1>
                            <p>Our dedicated marketing team handles all the SEO, SMM, email marketing, and other marketing projects of the clients. Our marketing-team employees are trained, experienced, and have well-grounded knowledge of different marketing platforms. They boost the clients’ reach and also maintain their reputation on the internet.</p>
                        </div>
                    </div>
                    <div class="news-item event-card card-h">
                        <div class="news-img-box">
                            <img src="../assets/imgs/mar1.jpeg" alt="Event"/>
                        </div>
                        <div class="news-item-body">
                            <h1 class="section-title">
                            Designer Team
                            </h1>
                            <p>IBSS Graphic Designers are creative and out-of-the-box thinkers. Our graphic designers are software-savvy and have meticulous knowledge of different design elements such as color combination, shapes, etc. They have been winning the clients hearts with the exceptional work.</p>
                        </div>
                    </div>
                    <div class="news-item event-card card-h">
                        <div class="news-img-box">
                            <img src="../assets/imgs/mar2.jpeg" alt="Event"/>
                        </div>
                        <div class="news-item-body">
                            <h1 class="section-title">
                            Developer Team
                            </h1>
                            <p>Our web development team is full of excellent, talented, and professional group of people who have proven themselves capable of website designing innovative and lucrative websites. Majority of our developers are senior.</p>
                        </div>
                    </div>
                    <div class="news-item event-card card-h">
                        <div class="news-img-box">
                            <img src="../assets/imgs/mar3.jpeg" alt="Event"/>
                        </div>
                        <div class="news-item-body">
                            <h1 class="section-title">
                            Testing Team
                            </h1>
                            <p>We have produced wonderful results for different clients, and this couldn’t have been happened without the support of the testing team. Our testing team members determine all the GLITCHES from smallest bugs to hidden errors. They test the projects keeping all the different aspects in mind. And, they have played a vital role in making us and our clients successful.</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
        <section class="feature3-area feature3-style-2">
            <div class="custom-container">
                <div class="feature3-body">
                    <div class="section-header">
                        <h5 class="section-subtitle">OUR TEAM</h5>
                        <h1 class="section-title">FEW FACTS ABOUT US</h1>
                        <h6>Around all this, we have few core beliefs that we always carry along with us.</h6>
                    </div>

                    <div class="feature3-lists">
                        <div class="feature-box">
                            <i class="icon-box las la-check"></i>
                            <h3>Honesty</h3>
                            <p>We believe no business can be successful without honesty. Our company has high ethics, and we deal with our clients truthfully. </p>
                        </div>
                        <div class="feature-box">
                            <i class="icon-box las la-check"></i>
                            <h3>Credibility</h3>
                            <p>We are honored when clients entrust us with their projects. So, we work hard to surpass their expectations and deliver unbeatable results.</p>
                        </div>
                        <div class="feature-box">
                            <i class="icon-box las la-check"></i>
                            <h3>Knowledge</h3>
                            <p>Prior to developing a strategy, we study the client's project thoroughly. Thereafter, strategists develop a blueprint based on the research and their experiences, and trends in the market. Then, we execute the client’s project.</p>
                        </div>
                        <div class="feature-box">
                            <i class="icon-box las la-check"></i>
                            <h3>Quality</h3>
                            <p>We never compromise with the quality. We use latest technologies and equipment to work on the clients’ projects.</p>
                            <h6 className='bg1'><b>"We believe that projects which are executed only with high standards satisfy the clients, so we don't compromise with the quality."</b></h6>
                            <p>We test the project multiple times throughout the development cycle and make it free of bugs and errors.</p>
                        </div>
                        <div class="feature-box">
                            <i class="icon-box las la-check"></i>
                            <h3>Transparency</h3>
                            <p>We are open to clients, easy to contact, and fast to respond. We frequently communicate with the clients to know their opinions and ideas. We give wings to their ideas and bring them to reality.</p>
                            <p>Our well trained marketing experts take care of all the Search Engine Optimization (SEO), Search Engine Marketing (SEM), and Social Media Optimization (SMO) projects. We drive huge amount of customers to our clients’ websites. You can reach near as well as far customers by using Google Adwords in a correct way. We are savvy in bringing loyal customers to our clients. Call us PPC management consultants or a google adwords company in Chennai, our goal is to make you happy by providing business support and services at a competitive price.</p>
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

export default ourteam
