import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/Dashboard";
import Explorer from "../pages/Explorer";
import Knowledge from "../pages/Knowledge";
import Chat from "../pages/Chat";
import Search from "../pages/Search";
import Settings from "../pages/Settings";

export default function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/explorer" element={<Explorer />} />
            <Route path="/knowledge" element={<Knowledge />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/search" element={<Search />} />
            <Route path="/settings" element={<Settings />} />
        </Routes>
    );
}