import { site } from "../site";
import { Arrow } from "./Shared";

// "Work" lands on the flagship's heading (#work), the start of the case study
// and project sections, without auto-opening the full case study.
const navigation = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];
// `menu` adds the resume, which the header button no longer carries, to the
// phone menu only (the desktop row has no room for a fifth link at 768px).
function NavigationLinks({ home, menu = false }) {
  return (
    <>
      {navigation.map(({ label, href }) => (
        <a key={label} href={`${home}${href}`}>
          {label}
        </a>
      ))}
      {menu && (
        <a
          href={site.resume}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Resume PDF (opens in a new tab)"
        >
          Resume <span aria-hidden="true">↗</span>
        </a>
      )}
    </>
  );
}
// `home` is "/" on other pages, so the links lead back to the home sections.
export default function Navbar({ home = "" }) {
  return (
    <header className="site-header">
      <nav className="container nav" aria-label="Main navigation">
        <a className="wordmark" href={home || "#top"}>
          saad safdar<span aria-hidden="true">.</span>
        </a>
        <div className="nav-actions">
          <div className="nav-links desktop-navigation">
            <NavigationLinks home={home} />
          </div>
          <a
            className="button button-small"
            href={site.calendly}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book a call (opens in a new tab)"
          >
            Book a call
            <Arrow />
          </a>
          <details className="mobile-navigation">
            <summary className="menu-button" aria-label="Navigation menu">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M4 8h16M4 16h16" />
              </svg>
            </summary>
            <div className="nav-links">
              <NavigationLinks home={home} menu />
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
