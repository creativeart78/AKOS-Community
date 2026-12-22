import { useEffect, useState } from "react";

import NavigationBar from "./NavigationBar";

import { useAppStore } from "../../store/appStore";
import { getFiles } from "../../services/fileService";

import type { FileNode } from "../../types/file";

export default function ExplorerPanel() {

    const [folders, setFolders] = useState<FileNode[]>([]);

    const currentProject = useAppStore(
        (state) => state.currentProject
    );

    const currentFolder = useAppStore(
        (state) => state.currentFolder
    );

    const setCurrentProject = useAppStore(
        (state) => state.setCurrentProject
    );

    const setCurrentFolder = useAppStore(
        (state) => state.setCurrentFolder
    );

    useEffect(() => {

        getFiles(currentFolder).then(setFolders);

    }, [currentFolder]);

    return (

        <aside className="w-72 bg-slate-900 border-r border-slate-800 flex flex-col">

            <NavigationBar />

            <div className="px-4 py-3 border-b border-slate-800">

                <div className="text-xs uppercase tracking-wider text-slate-400">

                    Explorer

                </div>

                <div className="mt-2 text-xs text-slate-500">

                    {folders.length} Items

                </div>

            </div>

            <div className="flex-1 overflow-y-auto">

                {folders.map((folder) => (

                    <button

                        key={folder.path}

                        onClick={() => {

                            setCurrentProject(folder);

                        }}

                        onDoubleClick={() => {

                            if (folder.isDirectory) {

                                setCurrentFolder(folder.path);

                            }

                        }}

                        className={`w-full text-left px-4 py-3 border-b border-slate-800 transition-colors ${
                            currentProject.path === folder.path
                                ? "bg-blue-600 text-white"
                                : "text-slate-300 hover:bg-slate-800"
                        }`}

                    >

                        <div className="flex items-center justify-between">

                            <span className="truncate">

                                {folder.isDirectory ? "📁" : "📄"} {folder.name}

                            </span>

                            {folder.isDirectory && (

                                <span className="text-xs text-slate-500">

                                    {folder.itemCount ?? 0}

                                </span>

                            )}

                        </div>

                    </button>

                ))}

            </div>

        </aside>

    );

}