import { useContext } from "react";
import { CountContext } from "../context/Countcontext";

function Counter() {
  const { count, handleClick } = useContext(CountContext);

  return (
    <div>
      <h2>count: {count} </h2>
      <button onClick={handleClick}>Increase</button>
    </div>
  );
}

export default Counter;
