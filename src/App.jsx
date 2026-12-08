// import "./App.css";
// import "./superHero.css";
import { OTPGenerator } from "./OTP generator";
import { BrowserRouter,Routes, Route, } from "react-router";
// import { createContext, useState } from "react";
import SuperheroForm from "./SuperheroForm";
import Fetching from "./fetching";
// import ContextProvider from "./ContextProvider";
import CounterDiplayer from "./CounterDiplayer";
import useCountStore from './store/countStore';




export default function App() {
  // const [count, setCount] = useState(78);
  const {count, increment, decrement} = useCountStore();
  return (
    <>
      <CounterDiplayer />
      <OTPGenerator count={count} />
      {/* <ContextProvider>
        <OTPGenerator />
      </ContextProvider> */}
      {/* <Routes>
        <Route path="/" element={<OTPGenerator />} />
        <Route path="/superhero" element={<SuperheroForm />} />
        <Route path="/fetching" element={<Fetching />} />
      </Routes> */}
      
    </>
  );
}
