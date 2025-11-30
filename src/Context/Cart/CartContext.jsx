import React from "react";
import { createContext, useReducer } from "react";
import { cartReducer } from "./CartReducer.jsx"; // make sure this matches your export
import { addToCart, clear, remove } from "./CartActions.jsx";

export const CartContext = createContext();

const initialState = {
  items: [],
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const value = {
    items: state.items,
    add: (item) => dispatch(addToCart(item)),
    rem: (id) => dispatch(remove(id)),
    empty: () => dispatch(clear()),
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
