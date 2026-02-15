/* eslint-disable @next/next/no-html-link-for-pages */
/* eslint-disable @next/next/no-css-tags */
import Script from 'next/script';
import Image from 'next/image';
import Link from 'next/link';



const Layout = ({ children }: any) => {
  return (
    <>
      <Link href="#main-wrapper" id="backto-top" className="back-to-top">
        <i className="far fa-angle-double-up" style={{ fontSize: '10px' }}></i>
      </Link>

      <div id="preloader"></div>

      <div className="my_switcher  ">
        <ul>
          <li title="Light Mode">
            <a className="setColor light" data-theme="light">
              <i className="fal fa-lightbulb-on"></i>
            </a>
          </li>
          <li title="Dark Mode">
            <a className="setColor dark" data-theme="dark">
              <i className="fas fa-moon"></i>
            </a>
          </li>
        </ul>
      </div>

      <div id="main-wrapper" className="main-wrapper" style={{ minHeight: '100vh' }}>
        <header className="header axil-header header-style-1">
          <div id="axil-sticky-placeholder"></div>
          <div className="axil-mainmenu">
            <div className="container">
              <div className="header-navbar">
                <div className="header-logo">
                  <Link href={'/'}>
                    <Image className="light-version-logo" src="/assets/media/logo-dark.png" height={60} width={150} alt="logo" />
                  </Link>
                  <Link href={'/'}>
                    <Image className="dark-version-logo" src="/assets/media/logo-light.png" alt="logo" height={60} width={150} />
                  </Link>
                </div>
                <div className="header-main-nav">
                  <nav className="mainmenu-nav" id="mobilemenu-popup">
                    <div className="d-block d-lg-none">
                      <div className="mobile-nav-header">
                        <div className="mobile-nav-logo">
                          <Link href={'/'}>
                            <Image className="light-mode" src="/assets/media/logo-dark.png" height={60} width={100} alt="logo" />
                            <Image className="dark-mode" src="/assets/media/logo-light.png" alt="logo" height={60} width={100} />
                          </Link>
                        </div>
                        {/* <button className="mobile-menu-close" data-bs-dismiss="offcanvas">
                            <i className="fas fa-times"></i>
                          </button> */}
                      </div>
                    </div>
                    <ul className="mainmenu">

                      <li className="menu-item-has-children">
                        <a>Services</a>

                        <ul className="axil-submenu">
                          <div className=" container row service">
                            <div className="col-lg-4">
                              <li>
                                <span className="service-title">Design</span>
                              </li>
                              <li>
                                <Link href="/service/title/id">UI/UX</Link>
                              </li>
                              <li>
                                <Link href="/service/title/id">Graphics Design</Link>
                              </li>
                              <li>
                                <Link href="/service/title/id">Website Design</Link>
                              </li>
                              <li>
                                <Link href="/service/title/id">App Design</Link>
                              </li>
                              <li>
                                <Link href="/service/title/id">Prototype</Link>
                              </li>
                            </div>
                            <div className="col-lg-4">
                              <li>
                                <span className="service-title">Development</span>
                              </li>
                              <li>
                                <Link href="/service/title/id">Website Development</Link>
                              </li>
                              <li>
                                <Link href="/service/title/id">App Development</Link>
                              </li>
                              <li>
                                <Link href="/service/title/id">E-Commerce Development</Link>
                              </li>
                              <li>
                                <Link href="/service/title/id">Custom Development</Link>
                              </li>
                            </div>

                            <div className="col-lg-4">
                              <li>
                                <span className="service-title">Maintenance</span>
                              </li>
                              <li>
                                <Link href="/service/title/id">Website Maintenance</Link>
                              </li>
                              <li>
                                <Link href="/service/title/id">System Security</Link>
                              </li>
                              <li>
                                <Link href="/service/title/id">System Optimization</Link>
                              </li>
                            </div>
                            <div className="col-lg-12 text-center">
                              <li>
                                <Link href="/service" style={{ color: 'var(--color-link)' }}>
                                  See All
                                </Link>
                              </li>
                            </div>
                          </div>
                        </ul>
                      </li>
                      <li>
                        <Link href="/portfolio">Portfolio</Link>
                      </li>
                      <li className="menu-item-has-children">
                        <a>Products</a>
                        <ul className="axil-submenu">
                          <li>
                            <Link href="/products/title/id">Distributor Management System (DMS)</Link>
                          </li>
                          <li>
                            <Link href="/products/title/id">Sales Force Automation (SFA)</Link>
                          </li>
                          <li>
                            <Link href="/products/title/id">Point Of Sales (POS)</Link>
                          </li>
                          <li>
                            <Link href="/products/title/id">Warehouse Management</Link>
                          </li>
                          <li>
                            <Link href="/products/title/id">E Commerce</Link>
                          </li>
                        </ul>
                      </li>


                      <li className="menu-item-has-children">
                        <a>About Us</a>
                        <ul className="axil-submenu">
                          <li>
                            <Link href="/about/company">About Company </Link>
                          </li>
                          <li>
                            <Link href="/about/team">Our Team</Link>
                          </li>
                          <li>
                            <Link href="/about/process">Our Process</Link>
                          </li>
                          {/* <li>
                            <Link href="https://www.addiits.com" target="_blank">
                              Parent Company
                            </Link>
                          </li> */}
                        </ul>
                      </li>

                      <li>
                        <Link href="/contact">Contact</Link>
                      </li>
                    </ul>
                  </nav>
                </div>

                <div className="header-action">
                  <ul className="list-unstyled">
                    <li className="sidemenu-btn d-lg-block d-none">
                      <button className="btn-wrap" data-bs-toggle="offcanvas" data-bs-target="#offcanvasMenuRight">
                        <span></span>
                        <span></span>
                        <span></span>
                      </button>
                    </li>

                    <li className="mobile-menu-btn sidemenu-btn d-lg-none d-block">
                      <button className="btn-wrap btn-dark" data-bs-toggle="offcanvas" data-bs-target="#mobilemenu-popup">
                        <span></span>
                        <span></span>
                        <span></span>
                      </button>
                    </li>
                    <li className="my_switcher d-block d-lg-none">
                      <ul>
                        <li title="Light Mode">
                          <a className="setColor light" data-theme="light">
                            <i className="fal fa-lightbulb-on"></i>
                          </a>
                        </li>
                        <li title="Dark Mode">
                          <a className="setColor dark" data-theme="dark">
                            <i className="fas fa-moon"></i>
                          </a>
                        </li>
                      </ul>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </header>

        {children}

        {/* Footer */}

        <footer className="footer-area">
          <div className="container">
            <div className="footer-top">
              <div className="footer-social-link">
                <ul className="list-unstyled">
                  <li>
                    <Link href="../../../index.htm" data-sal="slide-up" data-sal-duration="500" data-sal-delay="100">
                      <i className="fab fa-facebook-f"></i>
                    </Link>
                  </li>
                  <li>
                    <Link href="../../../index-1.htm" data-sal="slide-up" data-sal-duration="500" data-sal-delay="200">
                      <i className="fab fa-twitter"></i>
                    </Link>
                  </li>
                  <li>
                    <Link href="../../../index-2.htm" data-sal="slide-up" data-sal-duration="500" data-sal-delay="300">
                      <i className="fab fa-pinterest-p"></i>
                    </Link>
                  </li>
                  <li>
                    <Link href="../../../index-3.htm" data-sal="slide-up" data-sal-duration="500" data-sal-delay="400">
                      <i className="fab fa-linkedin-in"></i>
                    </Link>
                  </li>
                  <li>
                    <Link href="../../../index-4.htm" data-sal="slide-up" data-sal-duration="500" data-sal-delay="500">
                      <i className="fab fa-instagram"></i>
                    </Link>
                  </li>
                  <li>
                    <Link href="../../../index-5.htm" data-sal="slide-up" data-sal-duration="500" data-sal-delay="600">
                      <i className="fab fa-vimeo-v"></i>
                    </Link>
                  </li>
                  <li>
                    <Link href="../../../index-6.htm" data-sal="slide-up" data-sal-duration="500" data-sal-delay="700">
                      <i className="fab fa-dribbble"></i>
                    </Link>
                  </li>
                  <li>
                    <Link href="../../../index-7.htm" data-sal="slide-up" data-sal-duration="500" data-sal-delay="800">
                      <i className="fab fa-behance"></i>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-main">
              <div className="row">
                <div className="col-xl-6 col-lg-5" data-sal="slide-right" data-sal-duration="800" data-sal-delay="100">
                  <div className="footer-widget border-end">
                    <div className="footer-newsletter">
                      <h2 className="title">Get in touch!</h2>
                      <p>Fusce varius, dolor tempor interdum tristique, dui urna bib endum magna, ut ullamcorper purus</p>
                      <form>
                        <div className="input-group">
                          <input type="email" className="form-control" placeholder="Email address" />
                          <button className="subscribe-btn" type="submit">
                            Subscribe
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
                <div className="col-xl-6 col-lg-7" data-sal="slide-left" data-sal-duration="800" data-sal-delay="100">
                  <div className="row">
                    <div className="col-sm-6">
                      <div className="footer-widget">
                        <h6 className="widget-title">Services</h6>
                        <div className="footer-menu-link">
                          <ul className="list-unstyled">
                            <li>
                              <Link href="service-design.html">Logo &amp; Branding</Link>
                            </li>
                            <li>
                              <Link href="service-development.html">Website Development</Link>
                            </li>
                            <li>
                              <Link href="service-development.html">Mobile App Development</Link>
                            </li>
                            <li>
                              <Link href="service-marketing.html">Search Engine Optimization</Link>
                            </li>
                            <li>
                              <Link href="service-marketing.html">Pay-Per-Click</Link>
                            </li>
                            <li>
                              <Link href="service-marketing.html">Social Media Marketing</Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-3">
                      <div className="footer-widget">
                        <h6 className="widget-title">Resourses</h6>
                        <div className="footer-menu-link">
                          <ul className="list-unstyled">
                            <li>
                              <Link href="blog.html">Blog</Link>
                            </li>
                            <li>
                              <Link href="case-study.html">Case Studies</Link>
                            </li>
                            <li>
                              <Link href="project.html">Portfolio</Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-3">
                      <div className="footer-widget">
                        <h6 className="widget-title">Support</h6>
                        <div className="footer-menu-link">
                          <ul className="list-unstyled">
                            <li>
                              <Link href="contact.html">Contact</Link>
                            </li>
                            <li>
                              <Link href="privacy-policy.html">Privacy Policy</Link>
                            </li>
                            <li>
                              <Link href="terms-of-use.html">Terms of Use</Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="footer-bottom" data-sal="slide-up" data-sal-duration="500" data-sal-delay="100">
              <div className="row">
                <div className="col-md-6">
                  <div className="footer-copyright">
                    <span className="copyright-text">
                      © 2021. All rights reserved by <Link href="https://axilthemes.com/">Axilthemes</Link>.
                    </span>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="footer-bottom-link">
                    <ul className="list-unstyled">
                      <li>
                        <Link href="privacy-policy.html">Privacy Policy</Link>
                      </li>
                      <li>
                        <Link href="terms-of-use.html">Terms of Use</Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>

        <div className="offcanvas offcanvas-end header-offcanvasmenu" tabIndex={-1} id="offcanvasMenuRight">
          <div className="offcanvas-header">
            <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
          </div>
          <div className="offcanvas-body">
            <form action="#" className="side-nav-search-form">
              <div className="form-group">
                <input type="text" className="search-field" name="search-field" placeholder="Search..." />
                <button className="side-nav-search-btn">
                  <i className="fas fa-search"></i>
                </button>
              </div>
            </form>
            <div className="row ">
              <div className="col-lg-5 col-xl-6">
                <ul className="main-navigation list-unstyled">
                  <li>
                    <Link href="index-1.html">Digitalw Agency</Link>
                  </li>
                  <li>
                    <Link href="index-2.html">Creative Agency</Link>
                  </li>
                  <li>
                    <Link href="index-3.html">Personal Portfolio</Link>
                  </li>
                  <li>
                    <Link href="index-4.html">Home Startup</Link>
                  </li>
                  <li>
                    <Link href="index-5.html">Corporate Agency</Link>
                  </li>
                </ul>
              </div>
              <div className="col-lg-7 col-xl-6">
                <div className="contact-info-wrap">
                  <div className="contact-inner">
                    <address className="address">
                      <span className="title">Contact Information</span>
                      <p>
                        Theodore Lowe, Ap #867-859 <br /> Sit Rd, Azusa New York
                      </p>
                    </address>
                    <address className="address">
                      <span className="title">We are Available 24/7. Call Now.</span>
                      <Link className="tel" href="tel:8884562790">
                        <i className="fas fa-phone"></i>(888) 456-2790
                      </Link>
                      <Link className="tel" href="tel:12125553333">
                        <i className="fas fa-fax"></i>(121) 255-53333
                      </Link>
                    </address>
                  </div>
                  <div className="contact-inner">
                    <h5 className="title">Find us here</h5>
                    <div className="contact-social-share">
                      <ul className="social-share list-unstyled">
                        <li>
                          <Link href="../../../index.htm">
                            <i className="fab fa-facebook-f"></i>
                          </Link>
                        </li>
                        <li>
                          <Link href="../../../index-1.htm">
                            <i className="fab fa-twitter"></i>
                          </Link>
                        </li>
                        <li>
                          <Link href="../../../index-7.htm">
                            <i className="fab fa-behance"></i>
                          </Link>
                        </li>
                        <li>
                          <Link href="../../../index-3.htm">
                            <i className="fab fa-linkedin-in"></i>
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <Script src="https://code.jquery.com/jquery-3.6.0.min.js" strategy="beforeInteractive"></Script>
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
      <Script onLoad={()=>console.log('loaded')}></Script> */}
    </>
  );
};

export default Layout;
