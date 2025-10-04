import "./master.css";

export default function HeroSection() {
  return (
    <div className="hero hidden-section" id="home">
      <div className="container">
        <div className="hero-content">
          <div className="main-text">

            <h1>Best Recips Collection for your interior.</h1>
            <p className="subtitle">
              Discover stylish and delicious furniture that perfectly fits your
              home.
            </p>

            <button className="buy-btn">
          <a
            style={{ textDecoration: "none", color: "white" }}
            href="#foods"
          >
            <span>View R</span><span>ecips</span>
          </a>
        </button>
          </div>

          <div className="img large-img">
            <img src="./photos/Hero.svg" alt="market" />
          </div>
        </div>

        
      </div>
    </div>
  );
}
