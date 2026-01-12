import "./Hero.css";
import heroBackground from '../../assets/hero-bg.jpg';

export default function Hero() {

  return (
    <section className="hero" id="home">
      <img className="heroBg" src={heroBackground} alt="" aria-hidden="true" />

      <div className="herovOverlay" aria-hidden="true" />

      <div className="heroInner container">
        <div className="heroContent">
          <h1 className="heroTitle">
            Reliable Plumbing
            <br />
            Services
          </h1>

          <div className="heroSubtitle">Your Trusted Local Plumber</div>

          <div className="heroActions">
            <button className="heroBtn heroBtn--primary" type="button">
              REQUEST SERVICE
            </button>

            <button className="heroBtn heroBtn--call" type="button">
              <span className="heroBtn__icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6.5 3.8c.7-.7 2-.7 2.7 0l1.6 1.6c.6.6.7 1.5.3 2.2l-.9 1.5c-.2.4-.2.9.1 1.2l3.3 3.3c.3.3.8.3 1.2.1l1.5-.9c.7-.4 1.6-.3 2.2.3l1.6 1.6c.7.7.7 2 0 2.7l-1 1c-.8.8-2 1.1-3.1.8-3.5-1-6.6-3-9.2-5.6C4.2 12.1 2.3 9 1.3 5.5c-.3-1.1 0-2.3.8-3.1l1-1Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>

              <span className="heroBtnStack">
                <span className="heroBtnSmall">CALL NOW</span>
                <span className="heroBtnBig">123-456-7890</span>
              </span>
            </button>
          </div>
        </div>
      </div>


    </section>
  );
}