


// import '../public/assets/css/vendor/bootstrap.min.css';
// import '../public/assets/css/vendor/font-awesome.css';
// import '../public/assets/css/vendor/slick.css';
// import '../public/assets/css/vendor/slick-theme.css';
// import '../public/assets/css/vendor/sal.css';
// import '../public/assets/css/vendor/magnific-popup.css';
// import '../public/assets/css/vendor/green-audio-player.min.css';
// import '../public/assets/css/app.css';
import '../public/assets/js/vendor/sal.js';
import Script from 'next/script';



export default function MyApp({ Component, pageProps }: any) {
  return (
    <>
      <Component {...pageProps} />
      <Script onLoad={() => console.log(' index js start')}></Script>
      <Script src="/assets/js/vendor/bootstrap.min.js" strategy="afterInteractive"></Script>
      <Script src="/assets/js/vendor/isotope.pkgd.min.js" strategy="afterInteractive"></Script>
      <Script src="/assets/js/vendor/imagesloaded.pkgd.min.js" strategy="afterInteractive"></Script>
      <Script src="/assets/js/vendor/waypoints.min.js" strategy="afterInteractive"></Script>
      <Script src="/assets/js/vendor/counterup.js" strategy="afterInteractive"></Script>
      <Script src="/assets/js/vendor/slick.min.js" strategy="afterInteractive"></Script>
      {/* <Script src="/assets/js/vendor/sal.js" strategy="afterInteractive"></Script> */}
      <Script src="/assets/js/vendor/jquery.magnific-popup.min.js" strategy="afterInteractive"></Script>
      <Script src="/assets/js/vendor/js.cookie.js" strategy="afterInteractive"></Script>
      <Script src="/assets/js/vendor/jquery.style.switcher.js" strategy="afterInteractive"></Script>
      <Script src="/assets/js/vendor/jquery.countdown.min.js" strategy="afterInteractive"></Script>
      <Script src="/assets/js/vendor/tilt.js" strategy="afterInteractive"></Script>
      <Script src="/assets/js/vendor/green-audio-player.min.js" strategy="afterInteractive"></Script>
      <Script src="/assets/js/vendor/jquery.nav.js" strategy="afterInteractive"></Script>
      <Script src="/assets/js/app.js" strategy="afterInteractive"></Script>
      <Script onLoad={() => console.log(' index js loaded')}></Script>

    </>
  )
}
