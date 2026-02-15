import Head from 'next/head';
import AppLayout from '../../components/layouts/app_layout';

export default function OurProcess(props:any) {
  return (
    <>
    <Head>
        <title>About Process</title>
    </Head>
      <AppLayout>
       {/* Work Process */}
       <section className="section section-padding bg-color-light pb--70">
            <div className="container">
                <div className="section-heading mb--90">
                    <span className="subtitle">Process</span>
                    <h2 className="title">Our logo design process</h2>
                    <p>Our comprehensive logo design strategy ensures a perfectly crafted logo for your business.</p>
                </div>
                <div className="process-work" data-sal="slide-right" data-sal-duration="1000" data-sal-delay="100">
                    <div className="thumbnail paralax-image">
                        <img src="/assets/media/others/process-1.png" alt="Thumbnail"/>
                    </div>
                    <div className="content">
                        <span className="subtitle">Step One</span>
                        <h3 className="title">Discover</h3>
                        <p>Donec metus lorem, vulputate at sapien sit amet, auctor iaculis lorem. In vel hendrerit nisi. Vestibulum eget risus velit. Aliquam tristique libero at dui sodales, et placerat orci lobortis. Maecenas ipsum neque, elementum id dignissim et, imperdiet vitae mauris.</p>
                    </div>
                </div>
                <div className="process-work content-reverse" data-sal="slide-left" data-sal-duration="1000" data-sal-delay="100">
                    <div className="thumbnail paralax-image">
                        <img src="/assets/media/others/process-2.png" alt="Thumbnail"/>
                    </div>
                    <div className="content">
                        <span className="subtitle">Step Two</span>
                        <h3 className="title">Prototype</h3>
                        <p>Donec metus lorem, vulputate at sapien sit amet, auctor iaculis lorem. In vel hendrerit nisi. Vestibulum eget risus velit. Aliquam tristique libero at dui sodales, et placerat orci lobortis. Maecenas ipsum neque, elementum id dignissim et, imperdiet vitae mauris.</p>
                    </div>
                </div>
                <div className="process-work" data-sal="slide-right" data-sal-duration="1000" data-sal-delay="100">
                    <div className="thumbnail paralax-image">
                        <img src="/assets/media/others/process-3.png" alt="Thumbnail"/>
                    </div>
                    <div className="content">
                        <span className="subtitle">Step Three</span>
                        <h3 className="title">Test</h3>
                        <p>Donec metus lorem, vulputate at sapien sit amet, auctor iaculis lorem. In vel hendrerit nisi. Vestibulum eget risus velit. Aliquam tristique libero at dui sodales, et placerat orci lobortis. Maecenas ipsum neque, elementum id dignissim et, imperdiet vitae mauris.</p>
                    </div>
                </div>
                <div className="process-work content-reverse" data-sal="slide-left" data-sal-duration="1000" data-sal-delay="100">
                    <div className="thumbnail paralax-image">
                        <img src="/assets/media/others/process-4.png" alt="Thumbnail"/>
                    </div>
                    <div className="content">
                        <span className="subtitle">Step four</span>
                        <h3 className="title">Build</h3>
                        <p>Donec metus lorem, vulputate at sapien sit amet, auctor iaculis lorem. In vel hendrerit nisi. Vestibulum eget risus velit. Aliquam tristique libero at dui sodales, et placerat orci lobortis. Maecenas ipsum neque, elementum id dignissim et, imperdiet vitae mauris.</p>
                    </div>
                </div>
            </div>
            <ul className="shape-group-17 list-unstyled">
                <li className="shape shape-1"><img src="/assets/media/others/bubble-24.png" alt="Bubble"/></li>
                <li className="shape shape-2"><img src="/assets/media/others/bubble-23.png" alt="Bubble"/></li>
                <li className="shape shape-3"><img src="/assets/media/others/line-4.png" alt="Line"/></li>
                <li className="shape shape-4"><img src="/assets/media/others/line-5.png" alt="Line"/></li>
                <li className="shape shape-5"><img src="/assets/media/others/line-4.png" alt="Line"/></li>
                <li className="shape shape-6"><img src="/assets/media/others/line-5.png" alt="Line"/></li>
            </ul>
        </section>

    </AppLayout></>
  );
}



export async function getStaticProps() {
  console.log(process.env.APP_NAME);
  return{
    props: {
      APP_NAME: process.env.APP_NAME
    }
  }
}