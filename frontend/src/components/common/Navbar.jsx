import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";

const Navbar = () => {
    return (
        <nav className="main-navbar">
            <BrandLogo />
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
        </nav>
    );
};

export default Navbar;
