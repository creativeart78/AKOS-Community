import ExplorerPanel from "../explorer/ExplorerPanel";
import AIPanel from "../ai/AIPanel";

export default function Workspace() {
    return (
        <main className="flex flex-1 overflow-hidden">

            <ExplorerPanel />

            <section className="flex-1 bg-slate-950 flex items-center justify-center">
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-white">
                        Welcome to AKOS
                    </h2>

                    <p className="text-slate-400 mt-4">
                        AI Knowledge Operating System
                    </p>
                </div>
            </section>

            <AIPanel />

        </main>
    );
}