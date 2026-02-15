import Head from 'next/head';
import AppLayout from '../../components/layouts/app_layout';

export default function SinglePortfolio() {
  return (
   <>
    <Head>
        <title>Portfolio Details</title>
    </Head>
     <AppLayout>
      {/* Breadcrumb Area Start */}
      <div className="breadcrum-area breadcrumb-banner single-breadcrumb">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="section-heading heading-left" data-sal="slide-right" data-sal-duration="1000" data-sal-delay="300">
                <h1 className="title h2">Portfolio title</h1>
                <p>A quick view of industry specific problems solved with design by the awesome team at Keystroke.</p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="banner-thumbnail" data-sal="slide-up" data-sal-duration="1000" data-sal-delay="400">
                <img className="paralax-image" src="/assets/media/project/project-2.png" alt="Illustration" />
              </div>
            </div>
          </div>
        </div>
        <ul className="shape-group-8 list-unstyled">
          <li className="shape shape-1" data-sal="slide-right" data-sal-duration="500" data-sal-delay="100">
            <img src="/assets/media/others/bubble-9.png" alt="Bubble" />
          </li>
          <li className="shape shape-2" data-sal="slide-left" data-sal-duration="500" data-sal-delay="200">
            <img src="/assets/media/others/bubble-20.png" alt="Bubble" />
          </li>
          <li className="shape shape-3" data-sal="slide-up" data-sal-duration="500" data-sal-delay="300">
            <img src="/assets/media/others/line-4.png" alt="Line" />
          </li>
        </ul>
      </div>


      <section className="section-padding case-study-brief">
            <div className="container">
                <div className="row align-items-xl-center">
                    <div className="col-lg-6" data-sal="slide-right" data-sal-duration="1000">
                        <div className="case-study-featured-thumb">
                            <img className="paralax-image" src="/assets/media/others/case-study-1.png" alt="Case Study"/>
                        </div>
                    </div>
                    <div className="col-xl-5 col-lg-6 offset-xl-1" data-sal="slide-left" data-sal-duration="1000" data-sal-delay="200">
                        <div className="case-study-featured">
                            <div className="section-heading heading-left">
                                <h2 className="title">Los Marineros</h2>
                                <p>From the designers and engineers who are creating the next generation of web and mobile experiences, to anyone putting a website together for the first time. We provide elegant solutions that set new standards for online publishing.</p>
                                <p>Digital technology has made our world more transparent and interconnected, posing new challenges and opportunities for every business. A holistic, user-centric perspective is what truly sets one apart.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section className="section-padding case-study-brief bg-color-mercury">
            <div className="container">
                <div className="row align-items-xl-center">
                    <div className="col-xl-5 col-lg-6" data-sal="slide-right" data-sal-duration="1000" data-sal-delay="200">
                        <div className="case-study-featured">
                            <div className="section-heading heading-left">
                                <h2 className="title">Los Marineros</h2>
                                <p>From the designers and engineers who are creating the next generation of web and mobile experiences, to anyone putting a website together for the first time. We provide elegant solutions that set new standards for online publishing.</p>
                                <p>Digital technology has made our world more transparent and interconnected, posing new challenges and opportunities for every business. A holistic, user-centric perspective is what truly sets one apart.</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 offset-xl-1" data-sal="slide-left" data-sal-duration="1000">
                        <div className="case-study-featured-thumb">
                            <img className="paralax-image" src="/assets/media/others/case-study-2.png" alt="Case Study"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        
        <section className="section-padding-equal case-study-solution">
            <div className="container">
                <div className="row">
                    <div className="col-lg-8 offset-lg-2">
                        <div className="section-heading heading-left">
                            <h2 className="title">Solutions</h2>
                            <p>From the designers and engineers who are creating the next generation of web and mobile experiences, to anyone putting a website together for the first time. We provide elegant solutions that set new standards for online publishing.</p>
                            <p>Digital technology has made our world more transparent and interconnected, posing new challenges and opportunities for every business. A holistic, user-centric perspective is what truly sets one apart. together for the first time. We provide elegant solutions.</p>
                        </div>
                        <div className="about-expert">
                            <div className="thumbnail paralax-image">
                                <img src="/assets/media/about/about-1.png" alt="Thumbnail"/>
                                <div className="popup-video">
                                    <a href="../../../watch.html?v=1iIZeIy7TqM" className="play-btn popup-youtube"><i className="fas fa-play"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ul className="shape-group-10 list-unstyled">
                <li className="shape shape-2"><img src="/assets/media/others/bubble-2.png" alt="Line"/></li>
                <li className="shape shape-3"><img src="/assets/media/others/bubble-1.png" alt="Line"/></li>
            </ul>
        </section>


    </AppLayout>
   </>
  );
}
