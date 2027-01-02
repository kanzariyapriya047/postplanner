import { Link } from "react-router-dom";
import "../../App.css";
import "./BrandLogo.css";

function BrandLogo({ className = "", variant = "light" }) {
    const logoPath = variant === "sidebar" ? "/postplanner-logo.svg" : "/postplanner-logo-light.svg";
    return (
        <Link className={"home-brand " + className} to="/" aria-label="PostPlanner home">
            <img className="home-brand-image" src={logoPath} alt="PostPlanner - Plan, Create, Publish" />
        </Link>
    );
}

export default BrandLogo;