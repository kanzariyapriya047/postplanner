import { createContext, useCallback, useState } from "react";
import axios from "axios";
import { API_BASE_URL } from "../utils/constants";

export const AuthContext = createContext();

function getTokenUserId(token) {
    try {
        const payloadPart = token?.split(".")[1];
        if (!payloadPart) return "";
        const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
        const paddedBase64 = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
        const payload = JSON.parse(window.atob(paddedBase64));
        const id = payload.id || payload._id || payload.userId || payload.sub;
        return id ? String(id) : "";
    } catch {
        return "";
    }
}

function getValidUserId(...values) {
    const value = values.find((candidate) => candidate !== undefined && candidate !== null && String(candidate).trim() !== "");
    if (value === undefined) return "";
    const id = String(value).trim();
    return id.toLowerCase() === "undefined" || id.toLowerCase() === "null" ? "" : id;
}

function isTokenExpired(token) {
    try {
        const payloadPart = token?.split(".")[1];
        if (!payloadPart) return true;
        const base64 = payloadPart.replace(/-/g, "+").replace(/_/g, "/");
        const paddedBase64 = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
        const payload = JSON.parse(window.atob(paddedBase64));
        return !payload.exp || Date.now() >= payload.exp * 1000;
    } catch {
        return true;
    }
}
function loadStoredUser() {
    const token = localStorage.getItem("token");
    if (!token) return null;
    if (isTokenExpired(token)) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        return null;
    }

    try {
        const storedUser = JSON.parse(localStorage.getItem("user")) || {};
        const userId = getValidUserId(storedUser._id, storedUser.id, storedUser.userId, getTokenUserId(token));
        if (!userId) return storedUser;
        const normalizedUser = { ...storedUser, id: String(userId), userId: String(userId) };
        localStorage.setItem("user", JSON.stringify(normalizedUser));
        return normalizedUser;
    } catch {
        localStorage.removeItem("user");
        return null;
    }
}

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(() => localStorage.getItem("token") || null);
    const [user, setUser] = useState(loadStoredUser);

    const login = async (email, password) => {
        const response = await axios.post(API_BASE_URL + "/auth/login", { email, password });
        const { token, data } = response.data;
        const userId = getValidUserId(data._id, data.id, data.userId, getTokenUserId(token));
        const normalizedUser = userId
            ? { ...data, id: String(userId), userId: String(userId) }
            : data;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(normalizedUser));
        setToken(token);
        setUser(normalizedUser);
        axios.defaults.headers.common["Authorization"] = "Bearer " + token;
        return normalizedUser;
    };

    const logout = useCallback(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        delete axios.defaults.headers.common["Authorization"];
        setToken(null);
        setUser(null);
    }, []);

    return <AuthContext.Provider value={{ user, token, login, logout }}>{children}</AuthContext.Provider>;
};
