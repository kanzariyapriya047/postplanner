import { Outlet } from "react-router-dom";
import Header from "../components/common/Header";
import Footer from "../components/common/Footer";

const AuthLayout = () => {
    return (
        <div className="auth-layout">
            <Header />

            <main className="auth-content">
                <Outlet />
            </main>

            <Footer />
        </div>
    );
};

export default AuthLayout;