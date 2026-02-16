import CountProvider from "./context/CountProvider";
import Counter from "./components/Counter";
import "./App.css";

function App() {
  return (
    <>
      <CountProvider>
        <Counter />
      </CountProvider>
    </>
  );
}

export default App;
