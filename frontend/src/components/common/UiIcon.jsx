const iconPaths = {
    dashboard: ["M3 10.5 12 3l9 7.5", "M5.5 9.5V21h13V9.5", "M9 21v-7h6v7"],
    users: ["M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2", "M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8", "M20 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"],
    clients: ["M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2", "M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8", "m16 11 2 2 4-4"],
    user: ["M20 21a8 8 0 0 0-16 0", "M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10"],
    share: ["M18 8a3 3 0 1 0-2.83-4", "M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6", "M18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6", "m8.6 10.5 6.8-3.6", "m8.6 13.5 6.8 3.6"],
    calendar: ["M8 2v4", "M16 2v4", "M3 10h18", "M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2z", "M8 14h.01", "M12 14h.01", "M16 14h.01", "M8 18h.01", "M12 18h.01"],
    send: ["m22 2-7 20-4-9-9-4 20-7z", "M22 2 11 13"],
    clock: ["M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20", "M12 6v6l4 2"],
    check: ["M20 6 9 17l-5-5", "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20"],
    alert: ["M12 9v4", "M12 17h.01", "M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"],
    history: ["M3 12a9 9 0 1 0 2.6-6.4L3 8", "M3 3v5h5", "M12 7v5l3 2"],
    activity: ["M3 12h4l3-8 4 16 3-8h4"],
    settings: ["M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8", "M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.7 2.9-.2-.1a1.7 1.7 0 0 0-1.8.2l-.2.1h-3.4l-.1-.2a1.7 1.7 0 0 0-1.5-1l-.2-.1-1.7-2.9.1-.2a1.7 1.7 0 0 0-.5-1.7l-.1-.2v-3.4l.2-.1a1.7 1.7 0 0 0 1-1.5l.1-.2 2.9-1.7.2.1a1.7 1.7 0 0 0 1.7-.5l.2-.1h3.4l.1.2a1.7 1.7 0 0 0 1.5 1l.2.1 1.7 2.9-.1.2a1.7 1.7 0 0 0 .5 1.7l.1.2v3.4z"],
    posts: ["M6 3h9l5 5v13H6z", "M14 3v6h6", "M9 13h8", "M9 17h8"],
    add: ["M12 5v14", "M5 12h14", "M20 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1z"],
    edit: ["m15 5 4 4", "M4 20l4.5-1 10-10a2.8 2.8 0 0 0-4-4l-10 10L4 20z"],
    message: ["M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z"],
    clipboard: ["M9 5h6", "M9 3h6a2 2 0 0 1 2 2v2H7V5a2 2 0 0 1 2-2z", "M7 5H5v16h14V5h-2", "m9 14 2 2 4-4"],
    image: ["M4 4h16v16H4z", "m4 16 5-5 4 4 3-3 4 4", "M9 9h.01"],
    upload: ["M12 16V4", "m7 9 5-5 5 5", "M4 16v4h16v-4"],
    shield: ["M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z", "m9 12 2 2 4-4"],
    star: ["m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"],
    grid: ["M3 3h8v8H3z", "M13 3h8v5h-8z", "M13 10h8v11h-8z", "M3 13h8v8H3z"],
    phone: ["M5 3h14v18H5z", "M10 18h4"],
    email: ["M3 5h18v14H3z", "m3 7 9 6 9-6"],
    logout: ["M10 17l5-5-5-5", "M15 12H3", "M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"],
};
const aliases = {
    dashboard: "dashboard", users: "users", clients: "clients", channels: "share", calendar: "calendar",
    "user management": "users", "client management": "clients", "channel management": "share", "publishing overview": "send",
    publishing: "send", scheduled: "clock", published: "check", failed: "alert", history: "history",
    activity: "activity", settings: "settings", posts: "posts", "my posts": "posts", "assigned posts": "posts",
    "create post": "add", drafts: "posts", "post management": "posts", "upload media": "upload", "media library": "image",
    "submit for approval": "send", "post status": "activity", "approval status": "activity", "review posts": "check", "post review": "check",
    "request changes": "edit", "approval history": "history", feedback: "message", "pending posts": "clock",
    approved: "check", rejected: "alert", "approve post": "check", "reject post": "alert",
    assignments: "clipboard", team: "users", "team activities": "activity", "publishing management": "send", "content calendar": "calendar", "post calendar": "calendar", profile: "user", user: "user", account: "shield",
    "workspace access": "shield", "personal information": "user", "account information": "shield",
    email: "email", phone: "phone", logout: "logout", star: "star",
};
function UiIcon({ name, size = 18, className = "" }) {
    const key = aliases[String(name || "").toLowerCase()] || "grid";
    return <svg className={"ui-icon " + className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {(iconPaths[key] || iconPaths.grid).map((path, index) => <path d={path} key={index} />)}
    </svg>;
}
export default UiIcon;