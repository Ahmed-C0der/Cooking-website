import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Productes from "./products";
import "./master.css";

export default function ProductDetails() {
  const { id ,TheName} = useParams(); // نجيب الـ id من الـ URL
  const [details, setDetails] = useState([]);

  
  useEffect(() => {

    fetch("/products.json")
      .then((response) => response.json())
      .then((responses) => {
        const filtered = responses[TheName].filter((e) => e.id === parseInt(id));
        setDetails(filtered);
      })
      .catch((err) => console.error("Error loading product details:", err));
  }, [id , TheName]);

  if (details.length === 0) {
    return <h1>We Are Loading the Data ...</h1>;
  }

  const product = details[0];

  return (
    <>
    <div className="parent">
      <div className="img">
        <img 
  src={product.imgSrc || "/placeholder.png"} 
  alt={product.name || "No Image"} 
/>

        <div className="quantity">
          <p>Discount is :{product.discount}%</p>
        </div>
      </div>
      <div className="info">
        <span>{product.name}</span>
        <span>{product.descripe}</span>
        <span><span className="text-color text-color"style={{fontSize:"18px"}}>price is :</span>{product.price}</span>
        <button>Buy Now</button>
      </div>
    </div>

    {/* <Productes from="st" title={TheName} fileName={TheName} mainBg={true} /> */}
    <Productes from="st" id={id} title={TheName} fileName={TheName} mainBg={true} />
    
    </>
  );
  
}

