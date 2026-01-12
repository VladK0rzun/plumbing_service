import { useState } from "react";
import "./Header.css";

function DropLogo() {
  return (
    <div className="brand">
      <span className="brandMark" aria-hidden="true">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2.5s6 7 6 12a6 6 0 1 1-12 0c0-5 6-12 6-12Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M9.2 15.2c.5 1.5 2 2.6 3.8 2.6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <span className="brandText">
        <span className="brandText--strong">PLUMBING</span>{" "}
        <span className="brandText--light">SERVICES</span>
      </span>
    </div>
  );
}

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header>
            <div className="topbarInner container">
                <DropLogo />

                <nav className="nav" aria-label="Primary">
                <a className="navLink" href="#home">Home</a>
                <a className="navLink" href="#about">About Us</a>
                <a className="navLink" href="#services">Services</a>
                <a className="navLink" href="#pricing">Pricing</a>
                </nav>

                <div className="topbarRight">
                <div className="callout">
                    <span className="calloutIcon" aria-hidden="true">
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

                    <div className="calloutText">
                    <div className="calloutSmall">24/7 Emergency Call</div>
                    <div className="calloutPhone">123-456-7890</div>
                    </div>
                </div>

                <button className="btn btn--quote" type="button">
                    GET A QUOTE
                </button>

                <button
                    className="burger"
                    type="button"
                    aria-label="Open menu"
                    aria-expanded={open}
                    onClick={() => setOpen((v) => !v)}
                >
                    <span />
                    <span />
                    <span />
                </button>
                </div>
            </div>

            {open && (
                <div className="mobileMenu">
                <div className="mobileMenuInner container">
                    <a className="mobileMenuLink" href="#home" onClick={() => setOpen(false)}>Home</a>
                    <a className="mobileMenuLink" href="#about" onClick={() => setOpen(false)}>About Us</a>
                    <a className="mobileMenuLink" href="#services" onClick={() => setOpen(false)}>Services</a>
                    <a className="mobileMenuLink" href="#pricing" onClick={() => setOpen(false)}>Pricing</a>

                    <button className="btn btn--quote btn--full" type="button">
                    GET A QUOTE
                    </button>
                </div>
                </div>
            )}
        </header>
    );
}