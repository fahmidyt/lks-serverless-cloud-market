import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1>☁️ Cloud Market</h1>
      <div>
        <Link to="/">Products</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/upload">Upload</Link>
        <Link to="/login">Login</Link>
      </div>
    </nav>
  )
}