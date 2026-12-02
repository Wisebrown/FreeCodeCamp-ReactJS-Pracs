// import "./App.css";
// import "./superHero.css";
import { OTPGenerator } from "./OTP generator";
import { BrowserRouter,Routes, Route } from "react-router";
import SuperheroForm from "./superHero app form";
import Fetching from "./fetching";
function App() {
  return (
    <>
      {/* <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <h1 className="text-4xl font-bold">Hello Tailwind</h1>
      </div> */}
      <Routes>
        <Route path="/" element={<OTPGenerator />} />
        <Route path="/superhero" element={<SuperheroForm />} />
        <Route path="/fetching" element={<Fetching />} />
      </Routes>
    </>
  );
}

export default App;
