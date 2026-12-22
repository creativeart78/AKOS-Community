import { useAppStore } from "../../store/appStore";

export default function StatusBar() {

    const project = useAppStore(
        (state) => state.currentProject
    );

    return (

        <footer className="h-8 bg-slate-900 border-t border-slate-800 flex justify-between items-center px-4 text-xs text-slate-400">

            <span>
                ✅ Ready
            </span>

            <span>
                📁 Project : <span className="text-blue-400">{project.name}</span>
            </span>

            <span>
                🤖 Ollama : Offline
            </span>

        </footer>

    );

}