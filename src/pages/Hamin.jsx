import { Link } from "react-router-dom";
import backgroundMobile from "../assets/background-mobile.webp";
import backgroundDesktop from "../assets/background-desktop.webp";

function Hamin() {
  return (
    <main
      className="page"
      style={{
        "--background-mobile": `url(${backgroundMobile})`,
        "--background-desktop": `url(${backgroundDesktop})`,
      }}
    >
      <section className="card" aria-label="Hamin">
        <div className="headline">
          <p className="eyebrow">HASASAGIM</p>
          <h1>Hamin</h1>
        </div>

        <nav className="links">
          <Link className="link-button" to="/">
            <span className="link-title">חזרה לעמוד הראשי</span>
          </Link>
        </nav>
      </section>
    </main>
  );
}

export default Hamin;
