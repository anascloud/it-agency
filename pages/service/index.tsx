import Head from 'next/head';
import AppLayout from '../../components/layouts/app_layout';
import Script from 'next/script';

export default function Services() {
  return (
    <>
      <Head>
        <title>Services</title>
      </Head>
      <AppLayout>
        <div className="breadcrum-area breadcrumb-banner">
          <div className="container">
            <div className="section-heading heading-left" data-sal="slide-right" data-sal-duration="1000" data-sal-delay="300">
              <h1 className="title h2">Best solutions for your business</h1>
              <p>Give your business a unique logo to stand out from crowd. We’ll create logo specifically for your company.</p>
            </div>
            <div className="banner-thumbnail" data-sal="slide-up" data-sal-duration="1000" data-sal-delay="400">
              <img className="paralax-image" src="/assets/media/banner/banner-thumb-4.png" alt="Illustration" />
            </div>
          </div>
          <ul className="shape-group-8 list-unstyled">
            <li className="shape shape-1" data-sal="slide-right" data-sal-duration="500" data-sal-delay="100">
              <img src="/assets/media/others/bubble-9.png" alt="Bubble" />
            </li>
            <li className="shape shape-2" data-sal="slide-left" data-sal-duration="500" data-sal-delay="200">
              <img src="/assets/media/others/bubble-21.png" alt="Bubble" />
            </li>
            <li className="shape shape-3" data-sal="slide-up" data-sal-duration="500" data-sal-delay="300">
              <img src="/assets/media/others/line-4.png" alt="Line" />
            </li>
          </ul>
        </div>

        <div className="service-scroll-navigation-area">
          <nav id="onepagenav" className="service-scroll-nav navbar onepagefixed">
            <div className="container">
              <ul className="nav nav-pills">
                <li className="nav-item">
                  <a className="nav-link" href="#section1">
                    Design
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#section2">
                    Development
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#section3">
                    Online Marketing
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#section4">
                    Business
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#section5">
                    Technology
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#section6">
                    Content Strategy
                  </a>
                </li>
              </ul>
            </div>
          </nav>

          <div className="section section-padding" id="section1">
            <div className="container">
              <div className="section-heading heading-left">
                <span className="subtitle">Service</span>
                <h2 className="title">Design</h2>
              </div>
              <div className="row">
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="100">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-29.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Logo &amp; Branding</a>
                      </h5>
                      <p>We design professional looking yet simple Logo. Our designs are search engine and user friendly.</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="200">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-27.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Website Design</a>
                      </h5>
                      <p>We design professional looking yet simple websites. Our designs are search engine and user friendly.</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="300">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-28.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Mobile app design</a>
                      </h5>
                      <p>We design professional looking yet Mobile Apps. Our designs are search engine and user friendly. </p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="100">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-4.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Graphic/print design</a>
                      </h5>
                      <p>From simple Content Management System to complex eCommerce developer, we cover it all.</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="200">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-30.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Video production</a>
                      </h5>
                      <p>From simple Content Management System to complex eCommerce developer, we cover it all.</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="section section-padding bg-color-light" id="section2">
            <div className="container">
              <div className="section-heading heading-left">
                <span className="subtitle">Service</span>
                <h2 className="title">Development</h2>
              </div>
              <div className="row">
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="100">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-31.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Content Managment</a>
                      </h5>
                      <p>We design professional looking yet simple Logo. Our designs are search engine and user friendly.</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="200">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-32.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Mobile app development</a>
                      </h5>
                      <p>We design professional looking yet simple websites. Our designs are search engine and user friendly.</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="300">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-33.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">eCommerce</a>
                      </h5>
                      <p>We design professional looking yet Mobile Apps. Our designs are search engine and user friendly. </p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="section section-padding" id="section3">
            <div className="container">
              <div className="section-heading heading-left">
                <span className="subtitle">Service</span>
                <h2 className="title">Online Marketing</h2>
              </div>
              <div className="row">
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="100">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-34.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">SEO</a>
                      </h5>
                      <p>We design professional looking yet simple Logo. Our designs are search engine and user friendly.</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="200">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-35.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Pay-per click</a>
                      </h5>
                      <p>We design professional looking yet simple websites. Our designs are search engine and user friendly.</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="300">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-36.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Email marketing</a>
                      </h5>
                      <p>We design professional looking yet Mobile Apps. Our designs are search engine and user friendly. </p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="100">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-37.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Display marketing</a>
                      </h5>
                      <p>From simple Content Management System to complex eCommerce developer, we cover it all.</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="200">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-38.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Social Media marketing</a>
                      </h5>
                      <p>From simple Content Management System to complex eCommerce developer, we cover it all.</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="section section-padding bg-color-light" id="section4">
            <div className="container">
              <div className="section-heading heading-left">
                <span className="subtitle">Service</span>
                <h2 className="title">Business</h2>
              </div>
              <div className="row">
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="100">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-39.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Digital strategy</a>
                      </h5>
                      <p>We design professional looking yet simple Logo. Our designs are search engine and user friendly.</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="200">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-40.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Business consulting</a>
                      </h5>
                      <p>We design professional looking yet simple websites. Our designs are search engine and user friendly.</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="300">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-41.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Content writing</a>
                      </h5>
                      <p>We design professional looking yet Mobile Apps. Our designs are search engine and user friendly. </p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="100">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-42.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Reporting</a>
                      </h5>
                      <p>We design professional looking yet Mobile Apps. Our designs are search engine and user friendly. </p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="section section-padding" id="section5">
            <div className="container">
              <div className="section-heading heading-left">
                <span className="subtitle">Service</span>
                <h2 className="title">Technology</h2>
              </div>
              <div className="row">
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="100">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-43.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Hosting</a>
                      </h5>
                      <p>We design professional looking yet simple Logo. Our designs are search engine and user friendly.</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="200">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-44.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Big data analysis</a>
                      </h5>
                      <p>We design professional looking yet simple websites. Our designs are search engine and user friendly.</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="section section-padding bg-color-light" id="section6">
            <div className="container">
              <div className="section-heading heading-left">
                <span className="subtitle">Service</span>
                <h2 className="title">Content strategy</h2>
              </div>
              <div className="row">
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="100">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-45.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Web Audit Practices</a>
                      </h5>
                      <p>industry-icon-1 Web Audit Practices A reputable marketing strategy company runs a complete digital,</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="200">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-46.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Marketing Flexibility</a>
                      </h5>
                      <p>Do you cater to other businesses, investors, decision-makers or consumers? A trustworthy digital</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
                <div className="col-lg-4 col-md-6" data-sal="slide-up" data-sal-duration="800" data-sal-delay="300">
                  <div className="services-grid service-style-2">
                    <div className="thumbnail">
                      <img src="/assets/media/icon/icon-47.png" alt="icon" />
                    </div>
                    <div className="content">
                      <h5 className="title">
                        {' '}
                        <a href="/service/title/id">Advertising Strategy</a>
                      </h5>
                      <p>Promoting your products and services online requires cutting-edge organic and paid search strategies to rise</p>
                      <a href="/service/title/id" className="more-btn">
                        Find out more
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    <Script onLoad={() => console.log(' index js start')}></Script>
        <Script src="https://code.jquery.com/jquery-3.6.0.min.js" strategy="beforeInteractive"></Script>
        <Script src="/assets/js/vendor/bootstrap.min.js" strategy="afterInteractive"></Script>
        <Script src="/assets/js/vendor/isotope.pkgd.min.js" strategy="afterInteractive"></Script>
        <Script src="/assets/js/vendor/imagesloaded.pkgd.min.js" strategy="afterInteractive"></Script>
        <Script src="/assets/js/vendor/waypoints.min.js" strategy="afterInteractive"></Script>
        <Script src="/assets/js/vendor/counterup.js" strategy="afterInteractive"></Script>
        <Script src="/assets/js/vendor/slick.min.js" strategy="afterInteractive"></Script>
        <Script src="/assets/js/vendor/sal.js" strategy="afterInteractive"></Script>
        <Script src="/assets/js/vendor/jquery.magnific-popup.min.js" strategy="afterInteractive"></Script>
        <Script src="/assets/js/vendor/js.cookie.js" strategy="afterInteractive"></Script>
        <Script src="/assets/js/vendor/jquery.style.switcher.js" strategy="afterInteractive"></Script>
        <Script src="/assets/js/vendor/jquery.countdown.min.js" strategy="afterInteractive"></Script>
        <Script src="/assets/js/vendor/tilt.js" strategy="afterInteractive"></Script>
        <Script src="/assets/js/vendor/green-audio-player.min.js" strategy="afterInteractive"></Script>
        <Script src="/assets/js/vendor/jquery.nav.js" strategy="afterInteractive"></Script>
        <Script src="/assets/js/app.js" strategy="afterInteractive"></Script>
        <Script onLoad={() => console.log(' index js loaded')}></Script>
   
      </AppLayout>
    </>
  );
}
