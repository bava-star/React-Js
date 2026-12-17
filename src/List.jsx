import React, { useState } from "react";
import {
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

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
  const [showDropdown, setShowDropdown] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // INCREASE CART QUANTITY

  const increase = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  // DECREASE CART QUANTITY

  const decrease = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // REMOVE CART ITEM

  const removeItem = (id) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  // TOTAL CART ITEMS

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // CLOSE DROPDOWN

  const closeDropdown = () => {
    setShowDropdown(false);
  };

  // TOGGLE SHOP DROPDOWN

  const toggleDropdown = () => {
    setShowDropdown((prev) => !prev);
  };

  // SEARCH FUNCTION

  const handleSearch = (e) => {
    const value = e.target.value;

    setSearch(value);

    if (value.trim() !== "") {
      closeDropdown();

      if (
        location.pathname !== "/cardpage" ||
        location.search !== "?category=All"
      ) {
        navigate("/cardpage?category=All");
      }
    }
  };

  // CLEAR SEARCH

  const clearSearch = () => {
    setSearch("");
  };

  return (
    <>
      {/* HEADER */}

      <header className="navbar">

        {/* LOGO IMAGE */}

        <div className="left-logo">
          <img src={logo} alt="Logo" />
        </div>

        {/* WEBSITE NAME */}

        <div className="logo">
          <h1>The Floral Flow</h1>
        </div>

        {/* SEARCH BAR */}

        <div className="search-box">
          <input
            type="text"
            className="search-header"
            placeholder="Search Flowers..."
            value={search}
            onChange={handleSearch}
          />

          {search && (
            <button
              type="button"
              onClick={clearSearch}
              style={{
                marginLeft: "8px",
                border: "none",
                background: "transparent",
                cursor: "pointer",
                fontSize: "18px",
                color: "#555",
              }}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </header>

      {/* NAVIGATION BAR */}

      <nav className="menu">
        <ul>

          {/* HOME */}

          <li>
            <HashLink
              smooth
              to="/#home"
              onClick={closeDropdown}
            >
              HOME
            </HashLink>
          </li>

          {/* SHOP BY COLLECTION */}

          <li>
            <HashLink
              smooth
              to="/#contact"
              onClick={closeDropdown}
            >
              SHOP BY COLLECTION
            </HashLink>
          </li>

          {/* ABOUT US */}

          <li>
            <HashLink
              smooth
              to="/#about"
              onClick={closeDropdown}
            >
              ABOUT US
            </HashLink>
          </li>

          {/* SHOP DROPDOWN */}

          <li className="dropdown">

            <button
              type="button"
              className="dropbtn"
              onClick={toggleDropdown}
              aria-expanded={showDropdown}
              aria-controls="shop-dropdown"
            >
              SHOP ▼
            </button>

            {showDropdown && (
              <div
                id="shop-dropdown"
                className="dropdown-content"
              >

                <Link
                  to="/cardpage?category=All"
                  onClick={() => {
                    clearSearch();
                    closeDropdown();
                  }}
                >
                  All Flowers
                </Link>

                <Link
                  to="/cardpage?category=Valentine"
                  onClick={() => {
                    clearSearch();
                    closeDropdown();
                  }}
                >
                  Valentine
                </Link>

                <Link
                  to="/cardpage?category=Rose"
                  onClick={() => {
                    clearSearch();
                    closeDropdown();
                  }}
                >
                  Rose
                </Link>

                <Link
                  to="/cardpage?category=Lily"
                  onClick={() => {
                    clearSearch();
                    closeDropdown();
                  }}
                >
                  Lily
                </Link>

                <Link
                  to="/cardpage?category=Mixed"
                  onClick={() => {
                    clearSearch();
                    closeDropdown();
                  }}
                >
                  Mixed
                </Link>

              </div>
            )}
          </li>

          {/* CART */}

          <li>
            <Link
              to="/cart"
              onClick={closeDropdown}
            >
              CART ({totalItems})
            </Link>
          </li>

        </ul>
      </nav>

      {/* ROUTES */}

      <Routes>

        {/* HOME PAGE */}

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

        {/* SHOP PAGE */}

        <Route
          path="/cardpage"
          element={
            <Cardpage
              key={location.search}
              cart={cart}
              setCart={setCart}
              search={search}
            />
          }
        />

        {/* CART PAGE */}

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