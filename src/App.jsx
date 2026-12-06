// import "./App.css";
// import "./superHero.css";
import { OTPGenerator } from "./OTP generator";
// import { BrowserRouter,Routes, Route, createContext,useState } from "react-router";
import { createContext, useState } from "react";
import SuperheroForm from "./SuperheroForm";
import Fetching from "./fetching";
import ContextProvider from "./ContextProvider";
// export const dataContext = createContext();
export default function App() {
  const [count, setCount] = useState(78);
  return (
    <>
      <ContextProvider>
        <OTPGenerator />
      </ContextProvider>
      {/* <Routes>
        <Route path="/" element={<OTPGenerator />} />
        <Route path="/superhero" element={<SuperheroForm />} />
        <Route path="/fetching" element={<Fetching />} />
      </Routes> */}
      
    </>
  );
}
