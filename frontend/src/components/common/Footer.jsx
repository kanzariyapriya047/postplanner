import BrandLogo from "./BrandLogo";

const Footer = () => {
    return (
        <footer className="app-footer">
            <BrandLogo />
            <p>
                © {new Date().getFullYear()} PostPlanner.
                All Rights Reserved.
            </p>
        </footer>
    );
};

export default Footer;
