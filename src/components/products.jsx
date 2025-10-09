import { useEffect, useState } from "react";
import "./master.css";
// import { Link } from "react-router-dom";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowLeft } from "@fortawesome/free-solid-svg-icons";

export default function Productes({
  title,
  fileName = "foods",
  mainBg = false,
  id,
  from = "As",
}) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [products, setProducts] = useState([]);
  //   const [category, setCategory] = useState("All");
  
  const [width, setWidth] = useState(300);

  useEffect(() => {
  const handleResize = () => {
    setWidth(window.innerWidth < 600 ? 225 : 300);
  };
  handleResize();
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);


  // ✅ fetch data
  useEffect(() => {
    fetch(`/products.json`)
      .then((response) => response.json())
      .then((data) => {
        const arr = data[fileName];
        setProducts(Array.isArray(arr) ? arr : []); // ✅ تأكد أنها array
      })
      .catch((error) => {
        console.error("Error loading products:", error);
        setProducts([]); // fallback
      });
  }, [fileName]);

  useEffect(() => {
    if (products.length === 0) return;

    // observer للصور (lazy load)
    const imgObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.src = entry.target.dataset.src;
            imgObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px 200px 0px" }
    );

    const lazyImgs = document.querySelectorAll(".lazy-img");
    lazyImgs.forEach((img) => imgObserver.observe(img));

    // observer للأقسام (لو from === "st")
    let sectionObserver;
    if (from === "st") {
      sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.remove("hidden-section");
              sectionObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.2 }
      );

      const allSections = document.querySelectorAll("body > #root > .App > *");
      allSections.forEach((el) => sectionObserver.observe(el));
    }

    // cleanup
    return () => {
      imgObserver.disconnect();
      if (sectionObserver) sectionObserver.disconnect();
    };
  }, [products, from /*category*/]);

    
  const handleTransform = (direction) => {
    if (direction === "left") {
      setCurrentIndex((prev) => (prev > 0 ? prev - 1 : 0));
    } else {
      setCurrentIndex((prev) => (prev < products.length - 1 ? prev + 1 : prev));
    }
  };

  return (
    <section id={id} className="hidden-section items">
      <div
        className="padding-section"
        style={
          mainBg
            ? { backgroundColor: "#FFF5E1" }
            : { backgroundColor: "#ffffff" }
        }
      >
        <h1 className="special-heading">{title}</h1>

        {title === "Drinks" && (
          <p
            className="text-color"
            style={{
              textAlign: "center",
              margin: "20px auto",
              width: "fit-content",
              fontSize: "20px",
            }}
          >
            Buy a Fresh juice
          </p>
        )}

        <div className="container">
          <div
            className="parent"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexDirection:"column",
              backgroundColor:"transparent"
            }}
          >
            <div
                className="controll-slide"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "15px",
                  
                }}
              >
                <button
                className="left"
                  style={{
                    color: "white",
                    backgroundColor: "#E63946",
                    padding: "5px 12px",
                    borderRadius: "6px",
                    border: "none",
                    cursor: "pointer",
                  }}
                  onClick={() => handleTransform("left")}
                >
                  <FontAwesomeIcon icon={faArrowLeft} />
                </button>
                <button
                  style={{
                    color: "white",
                    backgroundColor: "#E63946",
                    padding: "5px 12px",
                    borderRadius: "6px",
                    border: "none",
                    cursor: "pointer",
                  }}
                  onClick={() => handleTransform("right")}
                >
                  <FontAwesomeIcon icon={faArrowRight} />
                </button>
              </div>
            <div className="slide-container "style={{transform:`translateX(-${currentIndex * (width + 20)}px)`,overflow:"visible", transition:"0.5s",}}>
              

              {products && products.length > 0 ? (
                products.map((el) => (
                  <div style={{width: `${width}px`,}} key={el.id} className="product-card">
                    <div className="img">
                      <img
                        // width={350}
                        // data-src={el.imgSrc}
                        src={el.imgSrc}
                        className="not-lazy-img"
                        alt={el.name || "item"}
                      />
                    </div>
                    <Link to={`/Productes-Details/${fileName}/${el.id}`}>
                      <button
                        className="main-cl"
                        onClick={() =>
                          window.scrollTo({ top: 0, behavior: "smooth" })
                        }
                      >
                        Buy Now
                      </button>
                    </Link>
                  </div>
                ))
              ) : (
                <p>Loading products...</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
