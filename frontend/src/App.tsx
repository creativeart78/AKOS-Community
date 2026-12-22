import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import Workspace from "./components/workspace/Workspace";
import StatusBar from "./components/layout/StatusBar";

export default function App() {
    return (
        <div className="flex h-screen bg-slate-950 text-white">

            <Sidebar />

            <div className="flex flex-1 flex-col">

                <Header />

                <Workspace />

                <StatusBar />

            </div>

        </div>
    );
}