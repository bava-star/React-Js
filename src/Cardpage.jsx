import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./App1.css";

import ClassicValentine from "./assets/Classic-Valentine-Bunch_400x.webp";
import MixedRose from "./assets/MixedRose.webp";
import OrangeLily from "./assets/OrangeLily.webp";
import PinkGold from "./assets/PinkGold.webp";
import PinkRose from "./assets/PinkRose.webp";
import RedRose from "./assets/RedRose.avif";
import ValentineMix from "./assets/Valentine_mix_bunch_400x.avif";
import ValentineRose from "./assets/RedRose.avif";

function Cardpage({
  cart = [],
  setCart,
  search = "",
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(
    location.search
  );

  const category =
    params.get("category") || "All";

  const products = [
    {
      id: 1,
      name: "Classic Valentine",
      price: 3000,
      category: "Valentine",
      image: ClassicValentine,
    },
    {
      id: 2,
      name: "Mixed Rose",
      price: 4000,
      category: "Mixed",
      image: MixedRose,
    },
    {
      id: 3,
      name: "Orange Lily",
      price: 4500,
      category: "Lily",
      image: OrangeLily,
    },
    {
      id: 4,
      name: "Pink Gold",
      price: 3000,
      category: "Rose",
      image: PinkGold,
    },
    {
      id: 5,
      name: "Pink Rose",
      price: 3500,
      category: "Rose",
      image: PinkRose,
    },
    {
      id: 6,
      name: "Red Rose",
      price: 5000,
      category: "Rose",
      image: RedRose,
    },
    {
      id: 7,
      name: "Valentine Mix",
      price: 4000,
      category: "Valentine",
      image: ValentineMix,
    },
    {
      id: 8,
      name: "Valentine Rose",
      price: 3000,
      category: "Valentine",
      image: ValentineRose,
    },
  ];

  const addToCart = (product) => {
    setCart((oldCart) => {
      const existing = oldCart.find(
        (item) => item.id === product.id
      );

      if (existing) {
        return oldCart.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity:
                  item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...oldCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  const filteredProducts =
    products.filter(
      (item) =>
        item.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) &&
        (category === "All" ||
          item.category === category)
    );

  return (
    <div className="app">
      <section className="products-section">

        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h2>{category} Flowers</h2>

          <button
            className="cart-btn"
            onClick={() =>
              navigate("/cart")
            }
          >
            View Cart ({cart.length})
          </button>
        </div>

        <div className="product-grid">
          {filteredProducts.length >
          0 ? (
            filteredProducts.map(
              (item) => (
                <div
                  className="product-card"
                  key={item.id}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <h3>{item.name}</h3>

                  <p>
                    ₹{item.price}
                  </p>

                  <button
                    onClick={() =>
                      addToCart(item)
                    }
                  >
                    Add To Cart
                  </button>
                </div>
              )
            )
          ) : (
            <h3>
              No products found
            </h3>
          )}
        </div>
      </section>
    </div>
  );
}

export default Cardpage;