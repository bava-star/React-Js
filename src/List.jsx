import React, { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

import Home1 from "./Home1";
import Contact from "./Contact";
import About from "./About";
import Cardpage from "./Cardpage";
import Cart from "./Cart";

import logo from "./assets/logo1.png";
import "./Nav.css";

function List() {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");

  const increase = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decrease = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <>
      <header className="navbar">
  <div className="left-logo">
    <img src={logo} alt="Logo" />
  </div>

  <div className="logo">
    <h1>The Floral Flow</h1>
  </div>

  <div className="search-box">
    <input
      type="text"
      className="search-header"
      placeholder="Search Flowers..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  </div>
</header>

      <nav className="menu">
        <ul>
          <li>
            <HashLink smooth to="/#home">
              HOME
            </HashLink>
          </li>

          <li>
            <HashLink smooth to="/#contact">
              SHOP BY COLLECTION
            </HashLink>
          </li>

          <li>
            <HashLink smooth to="/#about">
              ABOUT US
            </HashLink>
          </li>

         <li className="dropdown">
  <Link to="/cardpage" className="dropbtn">
  SHOP ▼
</Link>

  <div className="dropdown-content">
    <Link to="/cardpage?category=All">All Flowers</Link>
    <Link to="/cardpage?category=Valentine">Valentine</Link>
    <Link to="/cardpage?category=Rose">Rose</Link>
    <Link to="/cardpage?category=Lily">Lily</Link>
    <Link to="/cardpage?category=Mixed">Mixed</Link>
  </div>
</li>

          <li>
            <Link to="/cart">
              CART ({totalItems})
            </Link>
          </li>
        </ul>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <section id="home">
                <Home1 />
              </section>

              <section id="contact">
                <Contact
                  cart={cart}
                  setCart={setCart}
                  search={search}
                />
              </section>

              <section id="about">
                <About />
              </section>
            </>
          }
        />

        <Route
          path="/cardpage"
          element={
            <Cardpage
              cart={cart}
              setCart={setCart}
              search={search}
            />
          }
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increase={increase}
              decrease={decrease}
              removeItem={removeItem}
            />
          }
        />
      </Routes>
    </>
  );
}

export default List;