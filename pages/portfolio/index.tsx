import Head from 'next/head';
import AppLayout from '../../components/layouts/app_layout';

export default function Portfolio() {
  return (
    <>
      <Head>
        <title>Portfolio</title>
      </Head>
        <AppLayout>
      <section className="section section-padding-equal ">
        <div className="container">
          <div className="section-heading heading-dark-left mb--90">
            {/* <span className="subtitle">Our Projects</span> */}
            <h2 className="title">Our projects</h2>
            {/* <p>Nulla facilisi. Nullam in magna id dolor blandit rutrum eget vulputate eget risus imperdiet.</p> */}
          </div>
          <div className="project-add-banner" data-sal="slide-up" data-sal-duration="1000">
            <div className="content">
              <span className="subtitle">branding, design</span>
              <h3 className="title">
                <a href="/portfolio/title/id">Godaddy- Online platform and website design</a>
              </h3>
              <div className="brand-logo">
                <img src="/assets/media/project/godaddy.png" alt="Godaddy" />
              </div>
            </div>
            <div className="thumbnail">
              <img src="/assets/media/project/mobile-mockup.png" alt="Mockup" />
            </div>
          </div>
          <div className="row row-45">
            <div className="col-md-6" data-sal="slide-up" data-sal-duration="1000">
              <div className="project-grid project-style-2">
                <div className="thumbnail">
                  <a href="/portfolio/title/id">
                    <img src="/assets/media/project/project-7.png" alt="project" />
                  </a>
                </div>
                <div className="content">
                  <span className="subtitle">ios, design</span>
                  <h3 className="title">
                    <a href="/portfolio/title/id">Mark Design</a>
                  </h3>
                </div>
              </div>
            </div>
            <div className="col-md-6" data-sal="slide-up" data-sal-duration="1000" data-sal-delay="200">
              <div className="project-grid project-style-2">
                <div className="thumbnail">
                  <a href="/portfolio/title/id">
                    <img src="/assets/media/project/project-8.png" alt="project" />
                  </a>
                </div>
                <div className="content">
                  <span className="subtitle">ios, design</span>
                  <h3 className="title">
                    <a href="/portfolio/title/id">Cynic Agency</a>
                  </h3>
                </div>
              </div>
            </div>
            <div className="col-md-6" data-sal="slide-up" data-sal-duration="1000">
              <div className="project-grid project-style-2">
                <div className="thumbnail">
                  <a href="/portfolio/title/id">
                    <img src="/assets/media/project/project-9.png" alt="project" />
                  </a>
                </div>
                <div className="content">
                  <span className="subtitle">ios, design</span>
                  <h3 className="title">
                    <a href="/portfolio/title/id">Archi- Online platform</a>
                  </h3>
                </div>
              </div>
            </div>
            <div className="col-md-6" data-sal="slide-up" data-sal-duration="1000" data-sal-delay="200">
              <div className="project-grid project-style-2">
                <div className="thumbnail">
                  <a href="/portfolio/title/id">
                    <img src="/assets/media/project/project-12.png" alt="project" />
                  </a>
                </div>
                <div className="content">
                  <span className="subtitle">ios, design</span>
                  <h3 className="title">
                    <a href="/portfolio/title/id">Wordpress theme</a>
                  </h3>
                </div>
              </div>
            </div>
          </div>
          {/* <div className="more-project-btn">
            <a href="portfolio.html" className="axil-btn btn-fill-white">
              Discover More Projects
            </a>
          </div> */}
        </div>
        <ul className="list-unstyled shape-group-10">
          <li className="shape shape-1">
            <img src="/assets/media/others/circle-1.png" alt="Circle" />
          </li>
          <li className="shape shape-2">
            <img src="/assets/media/others/line-3.png" alt="Circle" />
          </li>
          <li className="shape shape-3">
            <img src="/assets/media/others/bubble-5.png" alt="Circle" />
          </li>
        </ul>
      </section>
    </AppLayout>
    </>
  );
}
