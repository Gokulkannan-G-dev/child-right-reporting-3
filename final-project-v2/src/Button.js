import React from "react";

export default function Button({ text, type, onClick, htmlType }) {
  return (
    <button className={type} onClick={onClick} type={htmlType || "button"}>
      {text}
    </button>
  );
}
