import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from "./Home"
import Contact from "./Contact"

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{
        padding: "20px",
        background: "#1f1a17",
        display: "flex",
        gap: "20px"
      }}>
        <Link style={{ color: "white", textDecoration: "none" }} to="/">
          Home
        </Link>

        <Link style={{ color: "white", textDecoration: "none" }} to="/contact">
          Contact
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}