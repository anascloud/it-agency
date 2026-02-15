import Head from 'next/head';
import AppLayout from '../../components/layouts/app_layout';


export default function AboutCompany() {

  return (
   <>
   <Head>
    <title>About Us</title>
   </Head>
    <AppLayout>
      {/* Bread crumb */}
      <div className="breadcrum-area breadcrumb-banner">
        <div className="container">
          <div className="section-heading heading-left" data-sal="slide-right" data-sal-duration="1000" data-sal-delay="300">
            <h1 className="title h2">One of the fastest growing agency</h1>
            <p>We design and develop web and mobile applications for our clients worldwide.</p>
          </div>
          <div className="banner-thumbnail thumbnail-4" data-sal="slide-up" data-sal-duration="1000" data-sal-delay="400">
            <img src="/assets/media/banner/banner-thumb-3.png" alt="Illustration" />
          </div>
        </div>
        <ul className="shape-group-8 list-unstyled">
          <li className="shape shape-1" data-sal="slide-right" data-sal-duration="500" data-sal-delay="100">
            <img src="/assets/media/others/bubble-9.png" alt="Bubble" />
          </li>
          <li className="shape shape-2" data-sal="slide-left" data-sal-duration="500" data-sal-delay="200">
            <img src="/assets/media/others/bubble-22.png" alt="Bubble" />
          </li>
          <li className="shape shape-3" data-sal="slide-up" data-sal-duration="500" data-sal-delay="300">
            <img src="/assets/media/others/line-4.png" alt="Line" />
          </li>
        </ul>
      </div>

      {/* About */}
      <section className="section section-padding case-study-featured-area">
        <div className="container">
          <div className="row">
            <div className="col-xl-7 col-lg-6">
              <div className="case-study-featured-thumb text-start">
                <img src="/assets/media/others/case-study-4.png" alt="travel" />
              </div>
            </div>
            <div className="col-xl-5 col-lg-6">
              <div className="case-study-featured">
                <div className="section-heading heading-left">
                  <span className="subtitle">Who we are</span>
                  <h2 className="title">Building software for world changers</h2>
                  <p>
                    Donec metus lorem, vulputate at sapien sit amet, auctor iaculis lorem. In vel hendrerit nisi. Vestibulum eget risus velit. Aliquam tristique libero at dui
                    sodales, et placerat orci lobortis.
                  </p>
                  <p>Maecenas ipsum neque, elementum id dignissim et, imperdiet vitae mauris.</p>
                  <a href="#" className="axil-btn btn-fill-primary btn-large">
                    Read More
                  </a>
                </div>
                <div className="case-study-counterup">
                  <div className="single-counterup">
                    <h2 className="count-number">
                      <span className="number count">10</span>
                      <span className="symbol">+</span>
                    </h2>
                    <span className="counter-title">Years on the market</span>
                  </div>
                  <div className="single-counterup">
                    <h2 className="count-number">
                      <span className="number count">1500</span>
                      <span className="symbol">+</span>
                    </h2>
                    <span className="counter-title">Projects delivered so far</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* about quality */}
      <section className="section section-padding bg-color-dark pb--80 pb_lg--40 pb_md--20">
        <div className="container">
          <div className="section-heading heading-light-left mb--100">
            <span className="subtitle">Our Valus</span>
            <h2 className="title">Why should you work with us?</h2>
            <p className="opacity-50">Nulla facilisi. Nullam in magna id dolor blandit rutrum eget vulputate augue sed eu leo eget risus imperdiet.</p>
          </div>
          <div className="row">
            <div className="col-lg-4">
              <div className="about-quality active">
                <h3 className="sl-number">1</h3>
                <h5 className="title">Exceed clients’ and colleagues’ expectations</h5>
                <p>
                  Ut id orci ultricies, gravida arcu ac, elementum eros. Curabitur tortor ipsum, imperdiet eget odio ac, faucibus ultricies nisl. Maecenas scelerisque dignissim
                  elit.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="about-quality">
                <h3 className="sl-number">2</h3>
                <h5 className="title">Take ownership and question the status quo in a constructive manner</h5>
                <p>Nulla facilisi. Vestibulum vel urna eget magna condimentum faucibus. Sed arcu mi, semper sed suscipit vel, rhoncus vel justo.</p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="about-quality">
                <h3 className="sl-number">3</h3>
                <h5 className="title">Be brave, curious and experiment – learn from all successes and failures</h5>
                <p>
                  Quisque aliquet quis est in faucibus. Aenean eget lorem ac risus placerat convallis eget a eros. Suspendisse dignissim ultrices tellus, id placerat mauris lacinia
                  a.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="about-quality">
                <h3 className="sl-number">4</h3>
                <h5 className="title">Act in a way that makes all of us proud</h5>
                <p>
                  Proin dignissim facilisis tortor a mattis. Morbi non maximus nunc, ut mattis tellus. In hac habitasse platea dictumst. Mauris viverra enim tellus, vel ultrices
                  dolor aliquam non.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="about-quality">
                <h3 className="sl-number">5</h3>
                <h5 className="title">Build an inclusive, transparent and socially responsible culture</h5>
                <p>Maecenas eros sapien, egestas at elit nec, eleifend sagittis orci.</p>
              </div>
            </div>
          </div>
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
    </AppLayout></>
  );
}
