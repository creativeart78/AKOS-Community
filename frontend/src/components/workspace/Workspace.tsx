import ExplorerPanel from "../explorer/ExplorerPanel";
import AIPanel from "../ai/AIPanel";

import { useAppStore } from "../../store/appStore";

export default function Workspace() {

    const currentProject = useAppStore(
        (state) => state.currentProject
    );

    return (

        <main className="flex flex-1 overflow-hidden">

            <ExplorerPanel />

            <section className="flex-1 bg-slate-950 flex items-center justify-center p-10">

                <div className="w-full max-w-3xl">

                    {/* Breadcrumb */}

                    <div className="text-sm text-slate-500 mb-8">

                        🏠 AKOS

                        <span className="mx-2">›</span>

                        <span className="text-blue-400 font-medium">

                            {currentProject.name}

                        </span>

                    </div>

                    {/* Folder Icon */}

                    <div className="text-7xl text-center mb-6">

                        {currentProject.isDirectory ? "📂" : "📄"}

                    </div>

                    {/* Folder Name */}

                    <h1 className="text-5xl font-bold text-white text-center">

                        {currentProject.name}

                    </h1>

                    <p className="text-center text-slate-400 mt-3">

                        {currentProject.isDirectory ? "Current Folder" : "Current File"}

                    </p>

                    {/* Information Card */}

                    <div className="mt-10 bg-slate-900 border border-slate-800 rounded-xl p-6">

                        <div className="grid grid-cols-2 gap-6">

                            {/* Name */}

                            <div>

                                <div className="text-xs uppercase text-slate-500">

                                    Name

                                </div>

                                <div className="text-xl font-semibold text-white mt-2">

                                    {currentProject.name}

                                </div>

                            </div>

                            {/* Type */}

                            <div>

                                <div className="text-xs uppercase text-slate-500">

                                    Type

                                </div>

                                <div className="text-xl font-semibold text-blue-400 mt-2">

                                    {currentProject.isDirectory ? "Folder" : "File"}

                                </div>

                            </div>

                            {/* Items */}

                            <div>

                                <div className="text-xs uppercase text-slate-500">

                                    Items

                                </div>

                                <div className="text-xl font-semibold text-green-400 mt-2">

                                    {currentProject.itemCount ?? 0}

                                </div>

                            </div>

                            {/* Status */}

                            <div>

                                <div className="text-xs uppercase text-slate-500">

                                    Status

                                </div>

                                <div className="text-xl font-semibold text-amber-400 mt-2">

                                    Ready

                                </div>

                            </div>

                            {/* Path */}

                            <div className="col-span-2">

                                <div className="text-xs uppercase text-slate-500">

                                    Path

                                </div>

                                <div className="text-slate-300 mt-2 break-all">

                                    {currentProject.path}

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            <AIPanel />

        </main>

    );

}