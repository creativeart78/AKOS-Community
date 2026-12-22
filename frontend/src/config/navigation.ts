import {
    LayoutDashboard,
    FolderOpen,
    Brain,
    MessageSquare,
    Search,
    Settings
} from "lucide-react";

export const navigation = [

    {
        title: "Dashboard",
        icon: LayoutDashboard,
        path: "/"
    },

    {
        title: "Explorer",
        icon: FolderOpen,
        path: "/explorer"
    },

    {
        title: "Knowledge",
        icon: Brain,
        path: "/knowledge"
    },

    {
        title: "AI Chat",
        icon: MessageSquare,
        path: "/chat"
    },

    {
        title: "Search",
        icon: Search,
        path: "/search"
    },

    {
        title: "Settings",
        icon: Settings,
        path: "/settings"
    }

];