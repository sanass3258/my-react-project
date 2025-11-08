import './Button.css';
import { useState } from 'react';

const MyButton = () => {
  const [isOn, setIsOn] = useState(false);

  const toggleButton = () => {
    setIsOn((prev) => !prev);
  };

  const buttonStyles = {
    backgroundColor: isOn ? "green" : "orange",
    border: "1px solid orange",
    padding: "10px 20px",
    color: "white",
    borderRadius: "8px",
    fontWeight: "500",
    marginRight: "20px",
    cursor: "pointer",
  };

  return (
    <button style={buttonStyles} onClick={toggleButton}>
      {isOn ? "ON" : "OFF"}
    </button>
  );
};
            
export default MyButton;