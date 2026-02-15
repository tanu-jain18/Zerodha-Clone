import React, { useContext } from "react";
import GeneralContext from "./GeneralContext";

const BuyActionWindow = ({ uid }) => {
  const context = useContext(GeneralContext);
  
  return (
    <div
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        backgroundColor: "white",
        padding: "20px",
        boxShadow: "0 0 10px rgba(0,0,0,0.5)",
        zIndex: 1000,
        borderRadius: "8px",
        minWidth: "300px",
      }}
    >
      <h3>Buy {uid}</h3>
      <p>Buy window for {uid}</p>
      <button
        onClick={() => {
          context.closeBuyWindow();
        }}
        style={{
          padding: "8px 16px",
          backgroundColor: "#387ed8",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Close
      </button>
    </div>
  );
};

export default BuyActionWindow;
