import { useState } from "react";
import "./Home.css";
const Home = () => {
  const [numbers, setNumbers] = useState([]);
  const handleClick = (value) => {
    setNumbers([...numbers, value]);
  };
  const handlereslt = () => {
    const res = numbers
      .join("")
      .split(/(\D)/g)
      .map((value) => (value.match(/\d/g) ? parseInt(value, 0) : value))
      .reduce((acc, value, index, array) => {
        switch (value) {
          case "+":
            return (acc = acc + array[index + 1]);
          case "-":
            return (acc = acc - array[index + 1]);
          case "x":
            return (acc = acc * array[index + 1]);
          case "/":
            return (acc = acc / array[index + 1]);
          default:
            return acc;
        }
      });
    setNumbers([res]);
  };
  return (
    <>
      <div className="Home">
        <div className="blur"></div>
        <div className="border"></div>
        <div className="main">
          <div className="header">
            <h2>Calculator</h2>
            <span className="input">{numbers}</span>
            <span className="result">{}</span>
          </div>
          <div className="body">
            <div className="numbers">
              <button onClick={() => handleClick(1)}>1</button>
              <button onClick={() => handleClick(2)}>2</button>
              <button onClick={() => handleClick(3)}>3</button>
              <button onClick={() => handleClick(4)}>4</button>
              <button onClick={() => handleClick(5)}>5</button>
              <button onClick={() => handleClick(6)}>6</button>
              <button onClick={() => handleClick(7)}>7</button>
              <button onClick={() => handleClick(8)}>8</button>
              <button onClick={() => handleClick(9)}>9</button>
              <button id="zero" onClick={() => handleClick(0)}>
                0
              </button>
            </div>
            <div className="operators">
              <button onClick={() => handleClick("+")}>+</button>
              <button onClick={() => handleClick("-")}>-</button>
              <button onClick={() => handleClick("x")}>x</button>
              <button onClick={() => handleClick("/")}>/</button>
              <button onClick={() => handlereslt()}>=</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
