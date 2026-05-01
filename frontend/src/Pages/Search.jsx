import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./Search.css";

function Search() {

  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q");

  const [products,setProducts] = useState([]);
  const [recommendations,setRecommendations] = useState([]);
  const [found,setFound] = useState(true);

  useEffect(()=>{

    const fetchSearch = async () => {

      const res = await fetch(
        `http://127.0.0.1:8000/api/products/search/?q=${query}`
      );

      const data = await res.json();

      setFound(data.found);
      setProducts(data.products);
      setRecommendations(data.recommendations);

    };

    fetchSearch();

  },[query]);


  return (

    <div className="search-results">

      <h2>Search Results for "{query}"</h2>

      {found ? (

        <div className="product-grid">

          {products.map((item)=>(
            <div key={item.id} className="product-card">

              <img src={item.image} alt={item.name}/>

              <h3>{item.name}</h3>

              <p>₹{item.price}</p>

            </div>
          ))}

        </div>

      ) : (

        <>
          <h3>No exact product found 😢</h3>
          <p>You may like these 👇</p>

          <div className="product-grid">

            {recommendations.map((item)=>(
              <div key={item.id} className="product-card">

                <img src={item.image} alt={item.name}/>

                <h3>{item.name}</h3>

                <p>₹{item.price}</p>

              </div>
            ))}

          </div>

        </>
      )}

    </div>
  );
}

export default Search;