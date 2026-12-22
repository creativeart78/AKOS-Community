import {
    Home,
    FolderOpen,
    Brain,
    Bot,
    BarChart3,
    Settings
} from "lucide-react";

const menu = [
    { icon: Home, label: "Dashboard" },
    { icon: FolderOpen, label: "Explorer" },
    { icon: Brain, label: "Knowledge" },
    { icon: Bot, label: "AI Chat" },
    { icon: BarChart3, label: "Analytics" },
    { icon: Settings, label: "Settings" },
];

export default function Sidebar() {

    return (

        <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">

            <div className="p-6">

                <h1 className="text-3xl font-bold text-blue-400">

                    AKOS

                </h1>

                <p className="text-xs text-slate-500">

                    AI Knowledge OS

                </p>

            </div>

            <nav className="flex-1 px-2">

                {

                    menu.map(item => {

                        const Icon = item.icon;

                        return (

                            <button

                                key={item.label}

                                className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition"

                            >

                                <Icon size={18} />

                                {item.label}

                            </button>

                        );

                    })

                }

            </nav>

            <div className="p-4 border-t border-slate-800 text-xs text-slate-500">

                Version 1.0.0

            </div>

        </aside>

    );

}