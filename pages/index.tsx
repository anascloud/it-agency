/* eslint-disable @next/next/no-img-element */
import Link from 'next/link';
import AppLayout from '../components/layouts/app_layout';
import Script from 'next/script';
import Head from 'next/head';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';


export default function Index() {

  const [isLoading, setIsLoading] = useState(true);

  const router = useRouter();
  useEffect(() => {
    if(location.pathname !== '/') {
      console.log(location.pathname);
      router.push(location.pathname);      
    }
  });


  return  <>
  <Head>
    <title>addiits technology</title>
  </Head>
  <AppLayout>
    {/* Banner Section */}
    <section className="banner banner-style-2">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div className="banner-content" data-sal="slide-up" data-sal-duration="1000" data-sal-delay="100">
              <h1 className="title">Technology &amp; Innovation Hub</h1>
              <a href="portfolio.html" className="axil-btn btn-fill-white btn-large">
                View Showcase
              </a>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="banner-thumbnail">
              <div className="large-thumb" data-sal="zoom-in" data-sal-duration="500" data-sal-delay="300">
                <img src="assets/media/banner/laptop.png" alt="Laptop" />
              </div>
              <ul className="list-unstyled shape-group">
                <li className="shape shape-1" data-sal="slide-right" data-sal-duration="500" data-sal-delay="400">
                  <img src="assets/media/banner/marker.png" alt="Marker" />
                </li>

                <li className="shape shape-2" data-sal="slide-right" data-sal-duration="500" data-sal-delay="500">
                  <img src="assets/media/banner/chat-icon.png" alt="Chat" />
                </li>
                <li className="shape shape-3" data-sal="slide-left" data-sal-duration="500" data-sal-delay="600" style={{ zIndex: -1 }}>
                  <img src="assets/media/banner/sticker.png" alt="sticker" />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <ul className="list-unstyled shape-group-18">
        {/* <li className="shape shape-1" data-sal="slide-left" data-sal-duration="1000" data-sal-delay="100"><img src="assets/media/banner/banner-shape-1.png" alt="Shape"/></li> */}
        <li className="shape shape-2" data-sal="slide-right" data-sal-duration="1000" data-sal-delay="100">
          <img src="assets/media/banner/banner-shape-2.png" alt="Shape" />
        </li>
        <li className="shape shape-3" data-sal="zoom-in" data-sal-duration="500" data-sal-delay="600">
          <img src="assets/media/others/bubble-16.png" alt="Shape" />
        </li>
        <li className="shape shape-4" data-sal="zoom-in" data-sal-duration="500" data-sal-delay="600">
          <img src="assets/media/others/bubble-15.png" alt="Shape" />
        </li>
        <li className="shape shape-5" data-sal="zoom-in" data-sal-duration="500" data-sal-delay="600">
          <img src="assets/media/others/bubble-14.png" alt="Shape" />
        </li>
        <li className="shape shape-6" data-sal="zoom-in" data-sal-duration="500" data-sal-delay="600">
          <img src="assets/media/others/bubble-16.png" alt="Shape" />
        </li>
        <li className="shape shape-7" data-sal="slide-down" data-sal-duration="500" data-sal-delay="600">
          <img src="assets/media/others/bubble-26.png" alt="Shape" />
        </li>
      </ul>
    </section>

    {/* Service Section */}
    <section className="section section-padding">
      <div className="container">
        <div className="section-heading heading-left mb--20 mb_md--70">
          <span className="subtitle">What We Can Do For You</span>
          <h2 className="title">
            Services we can <br /> help you with
          </h2>
        </div>
        <div className="row">
          <div className="col-lg-4 mt--200 mt_md--0" data-sal="slide-up" data-sal-duration="800" data-sal-delay="100">
            <div className="services-grid service-style-2">
              <div className="thumbnail">
                <img src="assets/media/icon/icon-1.png" alt="icon" />
              </div>
              <div className="content">
                <h5 className="title">
                  {' '}
                  <a href="service-design.html">Design</a>
                </h5>
                <p>Simply drag and drop photos and videos into your workspace to automatically add them to your Collab Cloud library.</p>
                <a href="service-design.html" className="more-btn">
                  Find out more
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4 mt--100 mt_md--0" data-sal="slide-up" data-sal-duration="800" data-sal-delay="200">
            <div className="services-grid service-style-2 active">
              <div className="thumbnail">
                <img src="assets/media/icon/icon-2.png" alt="icon" />
              </div>
              <div className="content">
                <h5 className="title">
                  {' '}
                  <a href="service-development.html">Development</a>
                </h5>
                <p>Simply drag and drop photos and videos into your workspace to automatically add them to your Collab Cloud library.</p>
                <a href="service-development.html" className="more-btn">
                  Find out more
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-4" data-sal="slide-up" data-sal-duration="800" data-sal-delay="300">
            <div className="services-grid service-style-2">
              <div className="thumbnail">
                <img src="assets/media/icon/icon-6.png" alt="icon" />
              </div>
              <div className="content">
                <h5 className="title">
                  {' '}
                  <a href="service-content-strategy.html">Content strategy</a>
                </h5>
                <p>Simply drag and drop photos and videos into your workspace to automatically add them to your Collab Cloud library.</p>
                <a href="service-content-strategy.html" className="more-btn">
                  Find out more
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ul className="shape-group-7 list-unstyled">
        <li className="shape shape-1">
          <img src="assets/media/others/circle-2.png" alt="circle" />
        </li>
        <li className="shape shape-2">
          <img src="assets/media/others/bubble-2.png" alt="Line" />
        </li>
        <li className="shape shape-3">
          <img src="assets/media/others/bubble-1.png" alt="Line" />
        </li>
      </ul>
    </section>

    {/* Counter */}
    <section className="section section-padding bg-color-dark">
      <div className="container">
        <div className="section-heading heading-light">
          <span className="subtitle">Featured Case Study</span>
          <h2 className="title">Design startup movement</h2>
          <p>In vel varius turpis, non dictum sem. Aenean in efficitur ipsum, in egestas ipsum. Mauris in mi ac tellus.</p>
        </div>
        <div className="row">
          <div className="col-lg-3 col-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="100">
            <div className="counterup-progress active">
              <div className="icon">
                <img src="assets/media/icon/icon-7.png" alt="Apple" />
              </div>
              <div className="count-number h2">
                <span className="number count">15</span>
                <span className="symbol" style={{ marginLeft: '10px' }}>
                  +
                </span>
              </div>
              <h6 className="title">Years of operation</h6>
            </div>
          </div>
          <div className="col-lg-3 col-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="200">
            <div className="counterup-progress">
              <div className="icon">
                <img src="assets/media/icon/icon-8.png" alt="Apple" />
              </div>
              <div className="count-number h2">
                <span className="number count">360</span>
                <span className="symbol" style={{ marginLeft: '10px' }}>
                  +
                </span>
              </div>
              <h6 className="title">Projects deliverd</h6>
            </div>
          </div>
          <div className="col-lg-3 col-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="300">
            <div className="counterup-progress">
              <div className="icon">
                <img src="assets/media/icon/icon-9.png" alt="Apple" />
              </div>
              <div className="count-number h2">
                <span className="number count">600</span>
                <span className="symbol" style={{ marginLeft: '10px' }}>
                  +
                </span>
              </div>
              <h6 className="title">Specialist</h6>
            </div>
          </div>
          <div className="col-lg-3 col-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="400">
            <div className="counterup-progress">
              <div className="icon">
                <img src="assets/media/icon/apple.png" alt="Apple" />
              </div>
              <div className="count-number h2">
                <span className="number count">64</span>
                <span className="symbol" style={{ marginLeft: '10px' }}>
                  +
                </span>
              </div>
              <h6 className="title">Years of operation</h6>
            </div>
          </div>
        </div>
      </div>
      <ul className="shape-group-5 list-unstyled">
        <li className="shape shape-1">
          <img src="assets/media/others/circle-1.png" alt="line" />
        </li>
        <li className="shape shape-2">
          <img src="assets/media/others/line-3.png" alt="line" />
        </li>
        <li className="shape shape-3">
          <img src="assets/media/others/bubble-5.png" alt="line" />
        </li>
        <li className="shape shape-4">
          <img src="assets/media/others/bubble-6.png" alt="line" />
        </li>
      </ul>
    </section>

    {/* Testinomials */}
    <section className="section section-padding">
      <div className="container">
        <div className="section-heading heading-left">
          <span className="subtitle">Testimonial</span>
          <h2 className="title">From getting started</h2>
          <p>Nulla facilisi. Nullam in magna id dolor blandit rutrum eget vulputate augue sed eu leo eget risus imperdiet.</p>
        </div>
        <div className="row">
          <div className="col-lg-4" data-sal="slide-up" data-sal-duration="1000" data-sal-delay="100">
            <div className="testimonial-grid active">
              <span className="social-media">
                <img src="assets/media/icon/yelp-2.png" alt="Yelp" />
              </span>
              <p>“ Donec metus lorem, vulputate at sapien sit amet, auctor iaculis lorem. In vel hendrerit nisi. Vestibulum eget risus velit. ”</p>
              <div className="author-info">
                <div className="thumb">
                  <img src="assets/media/testimonial/testimonial-1.png" alt="Google Review" />
                </div>
                <div className="content">
                  <span className="name">Darrell Steward</span>
                  <span className="designation">Executive Chairman</span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4" data-sal="slide-up" data-sal-duration="1000" data-sal-delay="200">
            <div className="testimonial-grid">
              <span className="social-media">
                <img src="assets/media/icon/google-2.png" alt="google" />
              </span>
              <p>“ Donec metus lorem, vulputate at sapien sit amet, auctor iaculis lorem. In vel hendrerit nisi. Vestibulum eget risus velit. ”</p>
              <div className="author-info">
                <div className="thumb">
                  <img src="assets/media/testimonial/testimonial-2.png" alt="Google Review" />
                </div>
                <div className="content">
                  <span className="name">Savannah Nguyen</span>
                  <span className="designation">Executive Chairman</span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-4" data-sal="slide-up" data-sal-duration="1000" data-sal-delay="300">
            <div className="testimonial-grid">
              <span className="social-media">
                <img src="assets/media/icon/fb-2.png" alt="Facebook" />
              </span>
              <p>“ Donec metus lorem, vulputate at sapien sit amet, auctor iaculis lorem. In vel hendrerit nisi. Vestibulum eget risus velit. ”</p>
              <div className="author-info">
                <div className="thumb">
                  <img src="assets/media/testimonial/testimonial-3.png" alt="Google Review" />
                </div>
                <div className="content">
                  <span className="name">Floyd Miles</span>
                  <span className="designation">Executive Chairman</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ul className="shape-group-4 list-unstyled">
        <li className="shape-1">
          <img src="assets/media/others/bubble-1.png" alt="Bubble" />
        </li>
      </ul>
    </section>

    {/* Brand */}
    <section className="section section-padding bg-color-dark">
      <div className="container">
        <div className="section-heading heading-light-left">
          <span className="subtitle">Top Clients</span>
          <h2 className="title">We’ve built solutions for...</h2>
          <p>Design anything from simple icons to fully featured websites and applications.</p>
        </div>
        <div className="row">
          <div className="col-lg-3 col-6" data-sal="slide-up" data-sal-duration="500">
            <div className="brand-grid active">
              <img src="assets/media/brand/brand-1.png" alt="Brand" />
            </div>
          </div>
          <div className="col-lg-3 col-6" data-sal="slide-up" data-sal-duration="500" data-sal-delay="100">
            <div className="brand-grid">
              <img src="assets/media/brand/brand-2.png" alt="Brand" />
            </div>
          </div>
          <div className="col-lg-3 col-6" data-sal="slide-up" data-sal-duration="500" data-sal-delay="200">
            <div className="brand-grid">
              <img src="assets/media/brand/brand-3.png" alt="Brand" />
            </div>
          </div>
          <div className="col-lg-3 col-6" data-sal="slide-up" data-sal-duration="500" data-sal-delay="300">
            <div className="brand-grid">
              <img src="assets/media/brand/brand-4.png" alt="Brand" />
            </div>
          </div>
          <div className="col-lg-3 col-6" data-sal="slide-up" data-sal-duration="500" data-sal-delay="400">
            <div className="brand-grid">
              <img src="assets/media/brand/brand-5.png" alt="Brand" />
            </div>
          </div>
          <div className="col-lg-3 col-6" data-sal="slide-up" data-sal-duration="500" data-sal-delay="500">
            <div className="brand-grid">
              <img src="assets/media/brand/brand-6.png" alt="Brand" />
            </div>
          </div>
          <div className="col-lg-3 col-6" data-sal="slide-up" data-sal-duration="500" data-sal-delay="600">
            <div className="brand-grid">
              <img src="assets/media/brand/brand-7.png" alt="Brand" />
            </div>
          </div>
          <div className="col-lg-3 col-6" data-sal="slide-up" data-sal-duration="500" data-sal-delay="700">
            <div className="brand-grid">
              <img src="assets/media/brand/brand-8.png" alt="Brand" />
            </div>
          </div>
        </div>
      </div>
      <ul className="shape-group-2 list-unstyled">
        <li className="shape shape-1">
          <img src="assets/media/others/circle-1.png" alt="circle" />
        </li>
        <li className="shape shape-2">
          <img src="assets/media/others/line-3.png" alt="circle" />
        </li>
        <li className="shape shape-3">
          <img src="assets/media/others/bubble-3.png" alt="circle" />
        </li>
      </ul>
    </section>

    {/* Projects */}
    <section className="section section-padding-equal ">
      <div className="container">
        <div className="section-heading heading-dark-left mb--90">
          <span className="subtitle">Case study</span>
          <h2 className="title">Selected projects</h2>
          <p>Nulla facilisi. Nullam in magna id dolor blandit rutrum eget vulputate eget risus imperdiet.</p>
        </div>
        <div className="project-add-banner" data-sal="slide-up" data-sal-duration="1000">
          <div className="content">
            <span className="subtitle">branding, design</span>
            <h3 className="title">
              <a href="single-portfolio.html">Godaddy- Online platform and website design</a>
            </h3>
            <div className="brand-logo">
              <img src="assets/media/project/godaddy.png" alt="Godaddy" />
            </div>
          </div>
          <div className="thumbnail">
            <img src="assets/media/project/mobile-mockup.png" alt="Mockup" />
          </div>
        </div>
        <div className="row row-45">
          <div className="col-md-6" data-sal="slide-up" data-sal-duration="1000">
            <div className="project-grid project-style-2">
              <div className="thumbnail">
                <a href="single-portfolio.html">
                  <img src="assets/media/project/project-7.png" alt="project" />
                </a>
              </div>
              <div className="content">
                <span className="subtitle">ios, design</span>
                <h3 className="title">
                  <a href="single-portfolio.html">Mark Design</a>
                </h3>
              </div>
            </div>
          </div>
          <div className="col-md-6" data-sal="slide-up" data-sal-duration="1000" data-sal-delay="200">
            <div className="project-grid project-style-2">
              <div className="thumbnail">
                <a href="single-portfolio.html">
                  <img src="assets/media/project/project-8.png" alt="project" />
                </a>
              </div>
              <div className="content">
                <span className="subtitle">ios, design</span>
                <h3 className="title">
                  <a href="single-portfolio.html">Cynic Agency</a>
                </h3>
              </div>
            </div>
          </div>
          <div className="col-md-6" data-sal="slide-up" data-sal-duration="1000">
            <div className="project-grid project-style-2">
              <div className="thumbnail">
                <a href="single-portfolio.html">
                  <img src="assets/media/project/project-9.png" alt="project" />
                </a>
              </div>
              <div className="content">
                <span className="subtitle">ios, design</span>
                <h3 className="title">
                  <a href="single-portfolio.html">Archi- Online platform</a>
                </h3>
              </div>
            </div>
          </div>
          <div className="col-md-6" data-sal="slide-up" data-sal-duration="1000" data-sal-delay="200">
            <div className="project-grid project-style-2">
              <div className="thumbnail">
                <a href="single-portfolio.html">
                  <img src="assets/media/project/project-12.png" alt="project" />
                </a>
              </div>
              <div className="content">
                <span className="subtitle">ios, design</span>
                <h3 className="title">
                  <a href="single-portfolio.html">Wordpress theme</a>
                </h3>
              </div>
            </div>
          </div>
        </div>
        <div className="more-project-btn">
          <a href="portfolio.html" className="axil-btn btn-fill-white">
            Discover More Projects
          </a>
        </div>
      </div>
      <ul className="list-unstyled shape-group-10">
        <li className="shape shape-1">
          <img src="assets/media/others/circle-1.png" alt="Circle" />
        </li>
        <li className="shape shape-2">
          <img src="assets/media/others/line-3.png" alt="Circle" />
        </li>
        <li className="shape shape-3">
          <img src="assets/media/others/bubble-5.png" alt="Circle" />
        </li>
      </ul>
    </section>

    {/* blog */}
    <section className="section section-padding-equal">
      <div className="container">
        <div className="section-heading">
          <span className="subtitle">Whats Going On</span>
          <h2 className="title">Latest stories</h2>
          <p>News From Abstrak And Around The World Of Web Design And Complete Solution of Online Digital Marketing </p>
        </div>
        <div className="row g-0">
          <div className="col-xl-6" data-sal="slide-right" data-sal-duration="800" data-sal-delay="100">
            <div className="blog-list active">
              <div className="post-thumbnail">
                <a href="single-blog-2.html">
                  <img src="assets/media/blog/blog-1.png" alt="Blog Post" />
                </a>
              </div>
              <div className="post-content">
                <h5 className="title">
                  <a href="single-blog-2.html">How To Use a Remarketing Strategy To Get More</a>
                </h5>
                <p>Demand generation is a constant struggle for any business. Each marketing strategy you employ has...</p>
                <a href="single-blog-2.html" className="more-btn">
                  Learn more<i className="far fa-angle-right"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="col-xl-6" data-sal="slide-left" data-sal-duration="800" data-sal-delay="100">
            <div className="blog-list border-start">
              <div className="post-thumbnail">
                <a href="single-blog-3.html">
                  <img src="assets/media/blog/blog-2.png" alt="Blog Post" />
                </a>
              </div>
              <div className="post-content">
                <h5 className="title">
                  <a href="single-blog-3.html">SEO Statistics You Should Know in 2021</a>
                </h5>
                <p>Organic search has the potential to capture more than 40 percent of your gross revenue...</p>
                <a href="single-blog-3.html" className="more-btn">
                  Learn more<i className="far fa-angle-right"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ul className="shape-group-1 list-unstyled">
        <li className="shape shape-1">
          <img src="assets/media/others/bubble-1.png" alt="bubble" />
        </li>
        <li className="shape shape-2">
          <img src="assets/media/others/line-1.png" alt="bubble" />
        </li>
        <li className="shape shape-3">
          <img src="assets/media/others/line-2.png" alt="bubble" />
        </li>
        <li className="shape shape-4">
          <img src="assets/media/others/bubble-2.png" alt="bubble" />
        </li>
      </ul>
    </section>

    {/* Case Study */}
    <section className="section section-padding-equal case-study-featured-area">
      <div className="container">
        <div className="row">
          <div className="col-xl-5 col-lg-6" data-sal="slide-right" data-sal-duration="800">
            <div
              className="slick-slider slick-dot-nav featured-content"
              data-slick='{"infinite": true,"arrows": false, "dots": true, "slidesToShow": 1, "asNavFor": ".featured-thumbnail"}'
            >
              <div className="slick-slide">
                <div className="case-study-featured">
                  <div className="section-heading heading-left">
                    <span className="subtitle">Featured Case Study</span>
                    <h2 className="title">Logo, identity &amp; web design for Uber</h2>
                    <p>
                      Donec metus lorem, vulputate at sapien sit amet, auctor iaculis lorem. In vel hendrerit nisi. Vestibulum eget risus velit. Aliquam tristique libero at dui
                      sodales, et placerat orci lobortis.
                    </p>
                    <p>Maecenas ipsum neque, elementum id dignissim et, imperdiet vitae mauris.</p>
                    <a href="single-case-study.html" className="axil-btn btn-fill-primary btn-large">
                      Read Case Study
                    </a>
                  </div>
                  <div className="case-study-counterup">
                    <div className="single-counterup">
                      <h2 className="count-number">
                        <span className="number count">15</span>
                        <span className="symbol">%</span>
                      </h2>
                      <span className="counter-title">ROI increase</span>
                    </div>
                    <div className="single-counterup">
                      <h2 className="count-number">
                        <span className="number count">60</span>
                        <span className="symbol">k</span>
                      </h2>
                      <span className="counter-title">Monthly website visits</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="slick-slide">
                <div className="case-study-featured">
                  <div className="section-heading heading-left">
                    <span className="subtitle">Featured Case Study</span>
                    <h2 className="title">Website and web Development, Design</h2>
                    <p>
                      Donec metus lorem, vulputate at sapien sit amet, auctor iaculis lorem. In vel hendrerit nisi. Vestibulum eget risus velit. Aliquam tristique libero at dui
                      sodales, et placerat orci lobortis.
                    </p>
                    <p>Maecenas ipsum neque, elementum id dignissim et, imperdiet vitae mauris.</p>
                    <a href="single-case-study.html" className="axil-btn btn-fill-primary btn-large">
                      Read Case Study
                    </a>
                  </div>
                  <div className="case-study-counterup">
                    <div className="single-counterup">
                      <h2 className="count-number">
                        <span className="number count">15</span>
                        <span className="symbol">%</span>
                      </h2>
                      <span className="counter-title">ROI increase</span>
                    </div>
                    <div className="single-counterup">
                      <h2 className="count-number">
                        <span className="number count">60</span>
                        <span className="symbol">k</span>
                      </h2>
                      <span className="counter-title">Monthly website visits</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="slick-slide">
                <div className="case-study-featured">
                  <div className="section-heading heading-left">
                    <span className="subtitle">Featured Case Study</span>
                    <h2 className="title">Branding, website &amp; digital marketing for Apple</h2>
                    <p>
                      Donec metus lorem, vulputate at sapien sit amet, auctor iaculis lorem. In vel hendrerit nisi. Vestibulum eget risus velit. Aliquam tristique libero at dui
                      sodales, et placerat orci lobortis.
                    </p>
                    <p>Maecenas ipsum neque, elementum id dignissim et, imperdiet vitae mauris.</p>
                    <a href="single-case-study.html" className="axil-btn btn-fill-primary btn-large">
                      Read Case Study
                    </a>
                  </div>
                  <div className="case-study-counterup">
                    <div className="single-counterup">
                      <h2 className="count-number">
                        <span className="number count">15</span>
                        <span className="symbol">%</span>
                      </h2>
                      <span className="counter-title">ROI increase</span>
                    </div>
                    <div className="single-counterup">
                      <h2 className="count-number">
                        <span className="number count">60</span>
                        <span className="symbol">k</span>
                      </h2>
                      <span className="counter-title">Monthly website visits</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-7 col-lg-6 d-none d-lg-block" data-sal="slide-left" data-sal-duration="800">
            <div
              className="slick-slider slick-dot-nav featured-thumbnail"
              data-slick='{"infinite": true,"arrows": false, "dots": false, "fade": true, "slidesToShow": 1, "asNavFor": ".featured-content"}'
            >
              <div className="slick-slide">
                <div className="case-study-featured-thumb">
                  <img src="assets/media/others/case-study-4.png" alt="travel" />
                </div>
              </div>
              <div className="slick-slide">
                <div className="case-study-featured-thumb">
                  <img src="assets/media/others/case-study-5.png" alt="travel" />
                </div>
              </div>
              <div className="slick-slide">
                <div className="case-study-featured-thumb">
                  <img src="assets/media/others/case-study-6.png" alt="travel" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* pricing */}
    <section className="section bg-color-light section-padding">
      <div className="container">
        <div className="section-heading mb-0">
          <span className="subtitle">Pricing Plan</span>
          <h2 className="title">Find the Right Plan.</h2>
          <p>
            Flexible pricing options for freelancers <br /> and design teams.
          </p>
        </div>
        <div className="pricing-billing-duration">
          <ul>
            <li className="nav-item">
              <button className="nav-link active" id="yearly-plan-btn" type="button">
                Billed yearly
              </button>
            </li>
            <li className="nav-item billed-check-box">
              <input type="checkbox" id="pricing-checkbox" />
              <label htmlFor="pricing-checkbox"></label>
            </li>
            <li className="nav-item">
              <button className="nav-link" id="monthly-plan-btn" type="button">
                Billed monthly
              </button>
            </li>
          </ul>
        </div>
        <div className="row">
          <div className="col-lg-4" data-sal="slide-up" data-sal-duration="800" data-sal-delay="100">
            <div className="pricing-table active">
              <div className="star-icon">
                <i className="fas fa-star"></i>
              </div>
              <div className="pricing-header">
                <h3 className="title">Professional</h3>
                <span className="subtitle">A beautiful, simple website</span>
                <div className="price-wrap">
                  <div className="yearly-pricing">
                    <span className="amount">$119.99</span>
                    <span className="duration">/yearly</span>
                  </div>
                  <div className="monthly-pricing">
                    <span className="amount">$19.00</span>
                    <span className="duration">/monthly</span>
                  </div>
                </div>
                <div className="pricing-btn">
                  <a href="#" className="axil-btn btn-large-fluid btn-borderd">
                    Get Started Today
                  </a>
                </div>
              </div>
              <div className="pricing-body">
                <ul className="list-unstyled">
                  <li>10 Pages Responsive Website</li>
                  <li>5 PPC Campaigns</li>
                  <li>10 SEO Keywords</li>
                  <li>5 Facebook Camplaigns</li>
                  <li>2 Video Camplaigns</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-4" data-sal="slide-up" data-sal-duration="800" data-sal-delay="200">
            <div className="pricing-table">
              <div className="pricing-header">
                <h3 className="title">Standard</h3>
                <span className="subtitle">Small Team</span>
                <div className="price-wrap">
                  <div className="yearly-pricing">
                    <span className="amount">$219.99</span>
                    <span className="duration">/yearly</span>
                  </div>
                  <div className="monthly-pricing">
                    <span className="amount">$29.00</span>
                    <span className="duration">/monthly</span>
                  </div>
                </div>
                <div className="pricing-btn">
                  <a href="#" className="axil-btn btn-large-fluid btn-borderd">
                    Get Started Today
                  </a>
                </div>
              </div>
              <div className="pricing-body">
                <ul className="list-unstyled">
                  <li>50 Pages Responsive Website</li>
                  <li>Unlimited PPC Campaigns</li>
                  <li>Unlimited SEO Keywords</li>
                  <li>Unlimited Facebook Camplaigns</li>
                  <li>Unlimited Video Camplaigns</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-4" data-sal="slide-up" data-sal-duration="800" data-sal-delay="300">
            <div className="pricing-table">
              <div className="pricing-header">
                <h3 className="title">Ultimate</h3>
                <span className="subtitle">Large Team</span>
                <div className="price-wrap">
                  <div className="yearly-pricing">
                    <span className="amount">$559.99</span>
                    <span className="duration">/yearly</span>
                  </div>
                  <div className="monthly-pricing">
                    <span className="amount">$59.00</span>
                    <span className="duration">/monthly</span>
                  </div>
                </div>
                <div className="pricing-btn">
                  <a href="#" className="axil-btn btn-large-fluid btn-borderd">
                    Get Started Today
                  </a>
                </div>
              </div>
              <div className="pricing-body">
                <ul className="list-unstyled">
                  <li>10 Pages Responsive Website</li>
                  <li>5 PPC Campaigns</li>
                  <li>10 SEO Keywords</li>
                  <li>5 Facebook Camplaigns</li>
                  <li>2 Video Camplaigns</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ul className="shape-group-3 list-unstyled">
        <li className="shape shape-1">
          <img src="assets/media/others/line-1.png" alt="shape" />
        </li>
        <li className="shape shape-2">
          <img src="assets/media/others/bubble-4.png" alt="shape" />
        </li>
        <li className="shape shape-3">
          <img src="assets/media/others/hand-1.png" alt="shape" />
        </li>
      </ul>
    </section>

    {/* FAQ */}
    <section className="section section-padding-equal bg-color-light faq-area">
      <div className="container">
        <div className="row">
          <div className="col-lg-5 col-xl-4">
            <div className="section-heading heading-left">
              <span className="subtitle">Pricing Plan</span>
              <h3 className="title">Frequently asked questions</h3>
              <p>Aenean hendrerit laoreet vehicula. Nullam convallis augue at enim gravida pellentesque.</p>
            </div>
          </div>
          <div className="col-lg-7 col-xl-8">
            <div className="faq-accordion">
              <div className="accordion" id="accordion">
                <div className="accordion-item">
                  <h6 className="accordion-header">
                    <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faq1" aria-expanded="true" aria-controls="faq1">
                      Nunc rhoncus magna ut venenatis feugiat.
                    </button>
                  </h6>
                  <div id="faq1" className="accordion-collapse collapse show" data-bs-parent="#accordion">
                    <div className="accordion-body">
                      <p>
                        Vivamus magna est, placerat et dignissim et, elementum quis lacus. Nulla laoreet pharetra vehicula. Vestibulum euismod augue ac velit consectetur, ac
                        tincidunt ante hendrerit. Sed lacinia elementum felis, ut tempus ipsum blandit non.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h6 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq2" aria-expanded="false" aria-controls="faq2">
                      Nam interdum ante sapien, quis ullamcorper.
                    </button>
                  </h6>
                  <div id="faq2" className="accordion-collapse collapse" data-bs-parent="#accordion">
                    <div className="accordion-body">
                      <p>
                        Vivamus magna est, placerat et dignissim et, elementum quis lacus. Nulla laoreet pharetra vehicula. Vestibulum euismod augue ac velit consectetur, ac
                        tincidunt ante hendrerit. Sed lacinia elementum felis, ut tempus ipsum blandit non.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h6 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq3" aria-expanded="false" aria-controls="faq3">
                      Nam interdum ante sapien, quis ullamcorper.
                    </button>
                  </h6>
                  <div id="faq3" className="accordion-collapse collapse" data-bs-parent="#accordion">
                    <div className="accordion-body">
                      <p>
                        Vivamus magna est, placerat et dignissim et, elementum quis lacus. Nulla laoreet pharetra vehicula. Vestibulum euismod augue ac velit consectetur, ac
                        tincidunt ante hendrerit. Sed lacinia elementum felis, ut tempus ipsum blandit non.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h6 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq4" aria-expanded="false" aria-controls="faq4">
                      Nam interdum ante sapien, quis ullamcorper.
                    </button>
                  </h6>
                  <div id="faq4" className="accordion-collapse collapse" data-bs-parent="#accordion">
                    <div className="accordion-body">
                      <p>
                        Vivamus magna est, placerat et dignissim et, elementum quis lacus. Nulla laoreet pharetra vehicula. Vestibulum euismod augue ac velit consectetur, ac
                        tincidunt ante hendrerit. Sed lacinia elementum felis, ut tempus ipsum blandit non.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h6 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq5" aria-expanded="false" aria-controls="faq5">
                      Nam interdum ante sapien, quis ullamcorper.
                    </button>
                  </h6>
                  <div id="faq5" className="accordion-collapse collapse" data-bs-parent="#accordion">
                    <div className="accordion-body">
                      <p>
                        Vivamus magna est, placerat et dignissim et, elementum quis lacus. Nulla laoreet pharetra vehicula. Vestibulum euismod augue ac velit consectetur, ac
                        tincidunt ante hendrerit. Sed lacinia elementum felis, ut tempus ipsum blandit non.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="accordion-item">
                  <h6 className="accordion-header">
                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq6" aria-expanded="false" aria-controls="faq6">
                      Nam interdum ante sapien, quis ullamcorper.
                    </button>
                  </h6>
                  <div id="faq6" className="accordion-collapse collapse" data-bs-parent="#accordion">
                    <div className="accordion-body">
                      <p>
                        Vivamus magna est, placerat et dignissim et, elementum quis lacus. Nulla laoreet pharetra vehicula. Vestibulum euismod augue ac velit consectetur, ac
                        tincidunt ante hendrerit. Sed lacinia elementum felis, ut tempus ipsum blandit non.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ul className="shape-group-6 list-unstyled">
        <li className="shape shape-1">
          <img src="assets/media/others/bubble-7.png" alt="Bubble" />
        </li>
        <li className="shape shape-2">
          <img src="assets/media/others/line-4.png" alt="line" />
        </li>
      </ul>
    </section>

    {/* start project */}
    <section className="section call-to-action-area">
      <div className="container">
        <div className="call-to-action">
          <div className="section-heading heading-light">
            <span className="subtitle">Lets Work Together</span>
            <h2 className="title">Need a successful project?</h2>
            <a href="contact.html" className="axil-btn btn-large btn-fill-white">
              Estimate Project
            </a>
          </div>
          <div className="thumbnail">
            <div className="larg-thumb" data-sal="zoom-in" data-sal-duration="600" data-sal-delay="100">
              <img src="assets/media/others/pc.png" alt="Computer" />
            </div>
            <ul className="list-unstyled small-thumb">
              <li className="shape shape-1" data-sal="slide-right" data-sal-duration="800" data-sal-delay="400">
                <img src="assets/media/others/comment.png" alt="Comments" />
              </li>
              <li className="shape shape-2" data-sal="slide-up" data-sal-duration="800" data-sal-delay="300">
                <img src="assets/media/others/keyboard.png" alt="Comments" />
              </li>
              <li className="shape shape-3" data-sal="slide-right" data-sal-duration="800" data-sal-delay="300">
                <img src="assets/media/others/mouse.png" alt="Comments" />
              </li>
              <li className="shape shape-4" data-sal="slide-left" data-sal-duration="800" data-sal-delay="300">
                <img src="assets/media/others/bell-icon.png" alt="Comments" />
              </li>
              <li className="shape shape-5" data-sal="zoom-in" data-sal-duration="800" data-sal-delay="200">
                <img src="assets/media/others/chat-bot.png" alt="Comments" />
              </li>
            </ul>
          </div>
        </div>
      </div>
      <ul className="list-unstyled shape-group-9">
        <li className="shape shape-1">
          <img src="assets/media/others/bubble-12.png" alt="Comments" />
        </li>
        <li className="shape shape-2">
          <img src="assets/media/others/bubble-16.png" alt="Comments" />
        </li>
        <li className="shape shape-3">
          <img src="assets/media/others/bubble-13.png" alt="Comments" />
        </li>
        <li className="shape shape-4">
          <img src="assets/media/others/bubble-14.png" alt="Comments" />
        </li>
        <li className="shape shape-5">
          <img src="assets/media/others/bubble-16.png" alt="Comments" />
        </li>
        <li className="shape shape-6">
          <img src="assets/media/others/bubble-15.png" alt="Comments" />
        </li>
        <li className="shape shape-7">
          <img src="assets/media/others/bubble-16.png" alt="Comments" />
        </li>
      </ul>
    </section>

  
  </AppLayout>
</>;
}
