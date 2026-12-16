import React from "react";
import Cardpage from "./Cardpage";

const Contact = ({
  cart,
  setCart,
  search,
}) => {
  return (
    <Cardpage
      cart={cart}
      setCart={setCart}
      search={search}
    />
  );
};

export default Contact;