import Link from "next/link";

export default function Navbar() {
  return (
    <>
      <div className="topbar">
        <div className="container topbar-content">
          <div className="topbar-left">
            <span>📞 +000 1234 5678</span>
            <span>✉️ infocompany@email.com</span>
            <span>📍 St. London 54th Bull</span>
          </div>

          <div className="topbar-right">
            <span>f</span>
            <span>t</span>
            <span>in</span>
          </div>
        </div>
      </div>

      <nav className="navbar">
        <div className="container navbar-content">
          <div className="logo">
            <img src="/logo.png" alt="logo" />
          </div>

          <ul className="nav-links">
            <li>
              <Link href="/">HOME</Link>
            </li>

            <li>
              <Link href="/contact">CONTACT</Link>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}