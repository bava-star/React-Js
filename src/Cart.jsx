import React, { useState } from "react";

function Cart({
  cart,
  increase,
  decrease,
  removeItem,
}) {
  const [step, setStep] = useState("cart");

  const [address, setAddress] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [payment, setPayment] =
    useState("Cash on Delivery");

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">

      {/* CART SECTION */}
      {step === "cart" && (
        <section className="cart-section">
          <h2>Shopping Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty!</p>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  className="cart-item"
                  key={item.id}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div>
                    <h3>{item.name}</h3>

                    <p>
                      Price: ₹{item.price}
                    </p>

                    <button
                      onClick={() =>
                        decrease(item.id)
                      }
                    >
                      -
                    </button>

                    <span className="quantity">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        increase(item.id)
                      }
                    >
                      +
                    </button>

                    <button
                      className="remove"
                      onClick={() =>
                        removeItem(item.id)
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              <h3>Total: ₹{total}</h3>

              <button
                className="checkout"
                onClick={() =>
                  setStep("shipping")
                }
              >
                Proceed to Checkout
              </button>
            </>
          )}
        </section>
      )}

      {/* SHIPPING SECTION */}
      {step === "shipping" && (
        <section className="checkout-section">
          <h2>Shipping Details</h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep("payment");
            }}
          >
            <input
              type="text"
              placeholder="Enter Your Name"
              required
              value={address.name}
              onChange={(e) =>
                setAddress({
                  ...address,
                  name: e.target.value,
                })
              }
            />

            <input
              type="tel"
              placeholder="Enter Phone Number"
              required
              value={address.phone}
              onChange={(e) =>
                setAddress({
                  ...address,
                  phone: e.target.value,
                })
              }
            />

            <textarea
              placeholder="Enter Full Address"
              required
              value={address.address}
              onChange={(e) =>
                setAddress({
                  ...address,
                  address:
                    e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Enter City"
              required
              value={address.city}
              onChange={(e) =>
                setAddress({
                  ...address,
                  city: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Enter Pincode"
              required
              value={address.pincode}
              onChange={(e) =>
                setAddress({
                  ...address,
                  pincode:
                    e.target.value,
                })
              }
            />

            <button type="submit">
              Continue to Payment
            </button>
          </form>
        </section>
      )}

      {/* PAYMENT SECTION */}
      {step === "payment" && (
        <section className="checkout-section">
          <h2>Payment Details</h2>

          <h3>
            Total Amount: ₹{total}
          </h3>

          <label>
            <input
              type="radio"
              name="payment"
              value="Cash on Delivery"
              checked={
                payment ===
                "Cash on Delivery"
              }
              onChange={(e) =>
                setPayment(
                  e.target.value
                )
              }
            />
            Cash on Delivery
          </label>

          <br />

          <label>
            <input
              type="radio"
              name="payment"
              value="UPI"
              checked={payment === "UPI"}
              onChange={(e) =>
                setPayment(
                  e.target.value
                )
              }
            />
            UPI
          </label>

          <br />

          <label>
            <input
              type="radio"
              name="payment"
              value="Card"
              checked={
                payment === "Card"
              }
              onChange={(e) =>
                setPayment(
                  e.target.value
                )
              }
            />
            Debit / Credit Card
          </label>

          <br /><br />

          <button
            onClick={() =>
              setStep("success")
            }
          >
            Place Order
          </button>
        </section>
      )}

      {/* SUCCESS SECTION */}
      {step === "success" && (
        <section className="success-section">
          <h1>✅</h1>

          <h2>
            Order Placed Successfully!
          </h2>

          <p>
            Thank you, {address.name}
          </p>

          <p>
            Payment Method: {payment}
          </p>

          <button
            onClick={() =>
              setStep("cart")
            }
          >
            Continue Shopping
          </button>
        </section>
      )}
    </div>
  );
}

export default Cart;