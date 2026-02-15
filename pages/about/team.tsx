/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from 'react';
import AppLayout from '../../components/layouts/app_layout';

import { DbService } from '../../helpers/services/db_service';
import Head from 'next/head';

export default function OurTeam() {
  const [isLoading, setIsLoading] = useState(true);
  const [teamData, setTeamData] = useState<any[]>([]);
  const dbService = new DbService();

  useEffect(() => {
    // Client side data fetching
    async function getUserData() {
      const response = await dbService.getTestData();
      if (response.Success) {
        setTeamData(response.Data);
      }
      setIsLoading(false);
    }

    console.log(process.env.APP_NAME);

    getUserData();
  }, []);

  return (
    <>
      <Head>
        <title>Our Team</title>
      </Head>
      <AppLayout>
      {/* {isLoading ? (
        <div>Loading...</div>
      ) : (
        <>
          <h1> Our Team</h1>
          <ul>
            {teamData!.map((user: any) => {
              return <li key={user.id}>{user.name}</li>;
            })}
          </ul>
        </>
      )} */}

      {/* Breadcrumb */}
      <div className="breadcrum-area breadcrumb-banner">
        <div className="container">
          <div className="section-heading heading-left" data-sal="slide-right" data-sal-duration="1000" data-sal-delay="300">
            <h1 className="title h2">Meet talent &amp; experience</h1>
            <p>Grow your business online by awesomely designed mobile apps that fits all types.</p>
          </div>
          <div className="banner-thumbnail thumbnail-2" data-sal="slide-up" data-sal-duration="1000" data-sal-delay="400">
            <img className="paralax-image" src="/assets/media/banner/banner-thumb-2.png" alt="Illustration" />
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

      {/* Expert */}
      <section className="section section-padding expert-counterup-area">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5">
              <div className="section-heading heading-left">
                <span className="subtitle">Experts in field</span>
                <h2>What makes us special?</h2>
                <p className="mb--50">In vel varius turpis, non dictum sem. Aenean in efficitur ipsum, in egestas ipsum. Mauris in mi ac tellus.</p>
                <a href="contact.html" className="axil-btn btn-large btn-fill-primary">
                  Careers
                </a>
              </div>
            </div>
            <div className="col-lg-6 offset-xl-1">
              <div className="row" id="no-equal-gallery">
                <div className="col-sm-6 no-equal-item" data-sal="slide-up" data-sal-duration="800" data-sal-delay="100">
                  <div className="counterup-progress counterup-style-2 active">
                    <div className="icon">
                      <img className="dark-icon" src="/assets/media/icon/icon-10.png" alt="Icon" />
                      <img className="light-icon" src="/assets/media/icon/icon-7.png" alt="Icon" />
                    </div>
                    <div className="count-number h2">
                      <span className="number count">15</span>
                      <span className="symbol">+</span>
                    </div>
                    <h6 className="title">Years of operation</h6>
                  </div>
                </div>
                <div className="col-sm-6 mt--90 mt_md--0 no-equal-item" data-sal="slide-up" data-sal-duration="800" data-sal-delay="200">
                  <div className="counterup-progress counterup-style-2">
                    <div className="icon">
                      <img className="dark-icon" src="/assets/media/icon/icon-11.png" alt="Icon" />
                      <img className="light-icon" src="/assets/media/icon/icon-8.png" alt="Icon" />
                    </div>
                    <div className="count-number h2">
                      <span className="number count">360</span>
                      <span className="symbol">+</span>
                    </div>
                    <h6 className="title">Projects deliverd</h6>
                  </div>
                </div>
                <div className="col-sm-6 no-equal-item" data-sal="slide-up" data-sal-duration="800" data-sal-delay="300">
                  <div className="counterup-progress counterup-style-2">
                    <div className="icon">
                      <img className="dark-icon" src="/assets/media/icon/icon-12.png" alt="Icon" />
                      <img className="light-icon" src="/assets/media/icon/icon-9.png" alt="Icon" />
                    </div>
                    <div className="count-number h2">
                      <span className="number count">600</span>
                      <span className="symbol">+</span>
                    </div>
                    <h6 className="title">Specialist</h6>
                  </div>
                </div>
                <div className="col-sm-6 no-equal-item" data-sal="slide-up" data-sal-duration="800" data-sal-delay="400">
                  <div className="counterup-progress counterup-style-2">
                    <div className="icon">
                      <img className="dark-icon" src="/assets/media/icon/apple-black.png" alt="Icon" />
                      <img className="light-icon" src="/assets/media/icon/apple.png" alt="Icon" />
                    </div>
                    <div className="count-number h2">
                      <span className="number count">64</span>
                      <span className="symbol">+</span>
                    </div>
                    <h6 className="title">Years of operation</h6>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section section-padding bg-color-dark pb--70 pb_lg--20 pb_md--0">
        <div className="container">
          <div className="section-heading heading-light">
            <span className="subtitle">Our valus</span>
            <h2 className="title mb--50">Meet The Team</h2>
            <p>Nulla facilisi. Nullam in magna id dolor blandit rutrum eget vulputate augue sed eu leo eget risus imperdiet.</p>
          </div>
          <div className="row">
            <div className="col-xl-3 col-sm-6">
              <div className="team-grid active">
                <div className="thumbnail">
                  <a href="single-team.html">
                    <img src="/assets/media/team/team-1.png" alt="Team Member" />
                  </a>
                </div>
                <div className="content">
                  <h4 className="title">
                    <a href="single-team.html">Savannah Nguyen</a>
                  </h4>
                  <span className="designation">Communications</span>
                  <span className="designation">Strategist</span>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6">
              <div className="team-grid">
                <div className="thumbnail">
                  <a href="single-team.html">
                    <img src="/assets/media/team/team-2.png" alt="Team Member" />
                  </a>
                </div>
                <div className="content">
                  <h4 className="title">
                    <a href="single-team.html">Jerome Bell</a>
                  </h4>
                  <span className="designation">Lead Research</span>
                  <span className="designation">Producer</span>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6">
              <div className="team-grid">
                <div className="thumbnail">
                  <a href="single-team.html">
                    <img src="/assets/media/team/team-3.png" alt="Team Member" />
                  </a>
                </div>
                <div className="content">
                  <h4 className="title">
                    <a href="single-team.html">Darlene Robertson</a>
                  </h4>
                  <span className="designation">Implementation</span>
                  <span className="designation">Specialist</span>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6">
              <div className="team-grid">
                <div className="thumbnail">
                  <a href="single-team.html">
                    <img src="/assets/media/team/team-4.png" alt="Team Member" />
                  </a>
                </div>
                <div className="content">
                  <h4 className="title">
                    <a href="single-team.html">Marvin McKinney</a>
                  </h4>
                  <span className="designation">Forward Interactions</span>
                  <span className="designation">Developer</span>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6">
              <div className="team-grid">
                <div className="thumbnail">
                  <a href="single-team.html">
                    <img src="/assets/media/team/team-5.png" alt="Team Member" />
                  </a>
                </div>
                <div className="content">
                  <h4 className="title">
                    <a href="single-team.html">Ralph Edwards</a>
                  </h4>
                  <span className="designation">Communications</span>
                  <span className="designation">Strategist</span>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6">
              <div className="team-grid">
                <div className="thumbnail">
                  <a href="single-team.html">
                    <img src="/assets/media/team/team-6.png" alt="Team Member" />
                  </a>
                </div>
                <div className="content">
                  <h4 className="title">
                    <a href="single-team.html">Kathryn Murphy</a>
                  </h4>
                  <span className="designation">Lead Research</span>
                  <span className="designation">Producer</span>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6">
              <div className="team-grid">
                <div className="thumbnail">
                  <a href="single-team.html">
                    <img src="/assets/media/team/team-7.png" alt="Team Member" />
                  </a>
                </div>
                <div className="content">
                  <h4 className="title">
                    <a href="single-team.html">Jane Cooper</a>
                  </h4>
                  <span className="designation">Implementation</span>
                  <span className="designation">Specialist</span>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-sm-6">
              <div className="team-grid">
                <div className="thumbnail">
                  <a href="single-team.html">
                    <img src="/assets/media/team/team-8.png" alt="Team Member" />
                  </a>
                </div>
                <div className="content">
                  <h4 className="title">
                    <a href="single-team.html">Cody Fisher</a>
                  </h4>
                  <span className="designation">Forward Interactions</span>
                  <span className="designation">Developer</span>
                </div>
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

      {/* About */}

      <section className="section section-padding-equal">
        <div className="container">
          <div className="section-heading">
            <span className="subtitle">Experts in field</span>
            <h2 className="title">
              Design startup <br /> movement
            </h2>
          </div>
          <div className="about-expert">
            <div className="thumbnail">
              <img src="/assets/media/about/about-1.png" alt="Thumbnail" />
              <div className="popup-video">
                <a href="../../../watch.html?v=1iIZeIy7TqM" className="play-btn popup-youtube">
                  <i className="fas fa-play"></i>
                </a>
              </div>
            </div>
            <ul className="frame-shape">
              <li className="shape shape-1">
                <img src="/assets/media/about/frame-1.png" alt="Frame" />
              </li>
              <li className="shape shape-2">
                <img src="/assets/media/about/frame-2.png" alt="Frame" />
              </li>
            </ul>
          </div>
        </div>
        <ul className="shape-group-16 list-unstyled">
          <li className="shape shape-1">
            <img src="/assets/media/others/circle-2.png" alt="circle" />
          </li>
          <li className="shape shape-2">
            <img src="/assets/media/others/bubble-2.png" alt="Line" />
          </li>
          <li className="shape shape-3">
            <img src="/assets/media/others/bubble-1.png" alt="Line" />
          </li>
        </ul>
      </section>
    </AppLayout>
    </>
  );
}
