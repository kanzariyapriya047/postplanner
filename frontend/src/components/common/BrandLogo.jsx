import { Link } from "react-router-dom";
import "../../App.css";
import "./BrandLogo.css";

function BrandLogo({ className = "" }) {
    return (
        <Link className={`home-brand ${className}`.trim()} to="/" aria-label="PostPlanner home">
            <span className="home-brand-mark" aria-hidden="true">p</span>
            <span>PostPlanner<span className="home-brand-dot">.</span></span>
        </Link>
    );
}

export default BrandLogo;
