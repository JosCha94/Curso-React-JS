import React from 'react';
import { FaCheck } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const iconTypes = {
  "check": (color) => <FaCheck className='Icon-svg' fill={color} />,
  "delete": (color) => <IoClose className='Icon-svg' fill={color} />,
};

function TodoIcon({ type, color, onClick }) {
  return (
    <span
      className={`IconTodo IconTodo-${type}`}
      onClick={onClick}>
      {iconTypes[type](color)}

    </span>
  );
}

export { TodoIcon };