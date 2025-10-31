import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

function Header() {
  return (
    <header className="bg-green-600 text-white shadow-md">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          Green<span className="text-yellow-300">Mart</span>
        </Link>
        {console.log("in to the footer")}
        {/* Navigation Links */}
        <nav className="space-x-6">
          <Link to="/" className="hover:text-yellow-300">Home</Link>
          <Link to="/products" className="hover:text-yellow-300">Products</Link>
          <Link to="/cart" className="hover:text-yellow-300 flex items-center gap-2">
            <FaShoppingCart /> Cart
          </Link>
          <Link to="/login" className="hover:text-yellow-300">Login</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
