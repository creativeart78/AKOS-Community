import { ArrowLeft, House } from "lucide-react";
import { useAppStore } from "../../store/appStore";
import { ROOT_FOLDER } from "../../services/fileService";

export default function NavigationBar() {

    const currentFolder = useAppStore(
        (state) => state.currentFolder
    );

    const setCurrentFolder = useAppStore(
        (state) => state.setCurrentFolder
    );

    const setCurrentProject = useAppStore(
        (state) => state.setCurrentProject
    );

    const goBack = useAppStore(
        (state) => state.goBack
    );

    const goHome = () => {

        setCurrentFolder(ROOT_FOLDER);

        setCurrentProject({

            name: "Workspace",

            path: ROOT_FOLDER,

            isDirectory: true,

            itemCount: 0,

        });

    };

    return (

        <div className="border-b border-slate-800">

            <div className="flex items-center gap-2 p-3">

                <button
                    onClick={goBack}
                    className="p-2 rounded hover:bg-slate-800 transition"
                    title="Back"
                >
                    <ArrowLeft size={18} />
                </button>

                <button
                    onClick={goHome}
                    className="p-2 rounded hover:bg-slate-800 transition"
                    title="Home"
                >
                    <House size={18} />
                </button>

                <div className="ml-2 text-xs text-slate-400 truncate">

                    {currentFolder}

                </div>

            </div>

        </div>

    );

}
