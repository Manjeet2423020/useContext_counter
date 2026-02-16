import { useState } from "react";
import { CountContext } from "./Countcontext";

function CountProvider({ children }) {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <CountContext.Provider value={{ count, handleClick }}>
      {children}
    </CountContext.Provider>
  );
}

export default CountProvider;
