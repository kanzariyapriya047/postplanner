
import { createContext, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../utils/constants";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(() => localStorage.getItem("token") || null);
    const [user, setUser] = useState(() => {
        if (!localStorage.getItem("token")) return null;
        try {
            return JSON.parse(localStorage.getItem("user")) || null;
        } catch {
            localStorage.removeItem("user");
            return null;
        }
    });

    // Login Function
    const login = async (email, password) => {
        const response = await axios.post(
            `${API_BASE_URL}/auth/login`,
            { email, password }
        );

        const { token, data } = response.data;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(data));

        setToken(token);
        setUser(data);

        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;

        return data;
    };

    // Logout Function
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        delete axios.defaults.headers.common["Authorization"];

        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
