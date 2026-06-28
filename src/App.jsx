import { Routes } from "react-router-dom";
import { BrowserRouter, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Signin from "./Pages/signin";
import Signup from "./Pages/signup";
function App() {
  return(
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>

    </>
  )

}

export default App
