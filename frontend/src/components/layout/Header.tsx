import { Search } from "lucide-react";
import { useAppStore } from "../../store/appStore";

export default function Header() {

    const currentProject = useAppStore(
        (state) => state.currentProject
    );

    return (

        <header className="h-16 border-b border-slate-800 bg-slate-900 flex items-center justify-between px-6">

            <div>

                <h1 className="text-xl font-bold text-white">

                    {currentProject.name}

                </h1>

                <p className="text-xs text-slate-500">

                    AI Knowledge Operating System

                </p>

            </div>

            <div className="flex items-center gap-3">

                <Search size={18} />

                <input
                    placeholder="Search..."
                    className="bg-slate-800 rounded-lg px-3 py-2 outline-none"
                />

            </div>

        </header>

    );

}