import AppLayout from '../../components/layouts/app_layout';
import Head from 'next/head';

export default function Products(){
    return (
      <>
      <Head>
        <title>Product ss</title>
      </Head>
      <AppLayout>
      <div className="breadcrum-area breadcrumb-banner">
            <div className="container">
                <div className="section-heading heading-left" data-sal="slide-right" data-sal-duration="1000" data-sal-delay="300">
                    <h1 className="title h2">Case Study</h1>
                    <p>We design and develop web and mobile applications for our clients worldwide.</p>
                </div>
                <div className="banner-thumbnail thumbnail-3" data-sal="slide-up" data-sal-duration="1000" data-sal-delay="400">
                    <img src="/assets/media/banner/banner-thumb-5.png" alt="Illustration"/>
                </div>
            </div>
            <ul className="shape-group-8 list-unstyled">
                <li className="shape shape-1" data-sal="slide-right" data-sal-duration="500" data-sal-delay="100">
                    <img src="/assets/media/others/bubble-9.png" alt="Bubble"/>
                </li>
                <li className="shape shape-2" data-sal="slide-left" data-sal-duration="500" data-sal-delay="200">
                    <img src="/assets/media/others/bubble-20.png" alt="Bubble"/>
                </li>
                <li className="shape shape-3" data-sal="slide-up" data-sal-duration="500" data-sal-delay="300">
                    <img src="/assets/media/others/line-4.png" alt="Line"/>
                </li>
            </ul>
        </div>


        <section className="pt--250 pt_lg--200 pt_md--100 pt_sm--80 case-study-page-area">
            <div className="container">
                <div className="row">
                    <div className="col-lg-6" data-sal="slide-right" data-sal-duration="1000">
                        <div className="case-study-featured-thumb thumb-1">
                            <img className="paralax-image" src="/assets/media/others/case-study-1.png" alt="Case Study"/>
                        </div>
                    </div>
                    <div className="col-xl-5 col-lg-6 offset-xl-1" data-sal="slide-left" data-sal-duration="1000" data-sal-delay="200">
                        <div className="case-study-featured">
                            <div className="section-heading heading-left">
                                <span className="subtitle">Featured Case Study</span>
                                <h2 className="title">Los Marineros</h2>
                                <p>Donec metus lorem, vulputate at sapien sit amet, auctor iaculis lorem. In vel hendrerit nisi. Vestibulum eget risus velit. Aliquam tristique libero at dui sodales, et placerat orci lobortis. Maecenas ipsum neque, elementum id dignissim et, imperdiet vitae mauris.</p>
                                <a href="single-case-study.html" className="axil-btn btn-fill-primary btn-large">Read Case Study</a>
                            </div>
                            <div className="case-study-counterup">
                                <div className="single-counterup">
                                    <h3 className="count-number">
                                        <span className="number count">15</span>
                                        <span className="symbol">%</span>
                                    </h3>
                                    <span className="counter-title">ROI increase</span>
                                </div>
                                <div className="single-counterup">
                                    <h3 className="count-number">
                                        <span className="number count">60</span>
                                        <span className="symbol">k</span>
                                    </h3>
                                    <span className="counter-title">Monthly website visits</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6 offset-xl-1 order-lg-2" data-sal="slide-left" data-sal-duration="1000" data-sal-delay="200">
                        <div className="case-study-featured-thumb thumb-2">
                            <img className="paralax-image" src="/assets/media/others/case-study-2.png" alt="Case Study"/>
                        </div>
                    </div>
                    <div className="col-lg-5 order-lg-1" data-sal="slide-right" data-sal-duration="1000">
                        <div className="case-study-featured">
                            <div className="section-heading heading-left">
                                <span className="subtitle">Featured case study</span>
                                <h2 className="title">Whitehorse</h2>
                                <p>Donec metus lorem, vulputate at sapien sit amet, auctor iaculis lorem. In vel hendrerit nisi. Vestibulum eget risus velit. Aliquam tristique libero at dui sodales, et placerat orci lobortis. Maecenas ipsum neque, elementum id dignissim et, imperdiet vitae mauris.</p>
                                <a href="single-case-study.html" className="axil-btn btn-fill-primary btn-large">Read Case Study</a>
                            </div>
                            <div className="case-study-counterup">
                                <div className="single-counterup">
                                    <h3 className="count-number">
                                        <span className="number count">15</span>
                                        <span className="symbol">%</span>
                                    </h3>
                                    <span className="counter-title">ROI increase</span>
                                </div>
                                <div className="single-counterup">
                                    <h3 className="count-number">
                                        <span className="number count">60</span>
                                        <span className="symbol">k</span>
                                    </h3>
                                    <span className="counter-title">Monthly website visits</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6 order-lg-3" data-sal="slide-right" data-sal-duration="1000">
                        <div className="case-study-featured-thumb thumb-3">
                            <img className="paralax-image" src="/assets/media/others/case-study-3.png" alt="Case Study"/>
                        </div>
                    </div>
                    <div className="col-lg-5 offset-xl-1 order-lg-4" data-sal="slide-left" data-sal-duration="1000" data-sal-delay="200">
                        <div className="case-study-featured">
                            <div className="section-heading heading-left">
                                <span className="subtitle">Featured Case Study</span>
                                <h2 className="title">Periscope Data</h2>
                                <p>Donec metus lorem, vulputate at sapien sit amet, auctor iaculis lorem. In vel hendrerit nisi. Vestibulum eget risus velit. Aliquam tristique libero at dui sodales, et placerat orci lobortis. Maecenas ipsum neque, elementum id dignissim et, imperdiet vitae mauris.</p>
                                <a href="single-case-study.html" className="axil-btn btn-fill-primary btn-large">Read Case Study</a>
                            </div>
                            <div className="case-study-counterup">
                                <div className="single-counterup">
                                    <h3 className="count-number">
                                        <span className="number count">15</span>
                                        <span className="symbol">%</span>
                                    </h3>
                                    <span className="counter-title">ROI increase</span>
                                </div>
                                <div className="single-counterup">
                                    <h3 className="count-number">
                                        <span className="number count">60</span>
                                        <span className="symbol">k</span>
                                    </h3>
                                    <span className="counter-title">Monthly website visits</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        </AppLayout>   
      </> 
    );
}