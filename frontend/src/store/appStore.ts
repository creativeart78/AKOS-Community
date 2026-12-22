import { create } from "zustand";
import type { FileNode } from "../types/file";

interface AppState {

    currentProject: FileNode;

    currentFolder: string;

    history: string[];

    setCurrentProject: (project: FileNode) => void;

    setCurrentFolder: (path: string) => void;

    goBack: () => void;

}

export const useAppStore = create<AppState>((set) => ({

    currentProject: {

        name: "Workspace",

        path: "/workspace",

        isDirectory: true,

        itemCount: 0,

    },

    currentFolder: "/workspace",

    history: ["/workspace"],

    setCurrentProject: (project) =>

        set({

            currentProject: project,

        }),

    setCurrentFolder: (path) =>

        set((state) => ({

            currentFolder: path,

            history: [...state.history, path],

        })),

    goBack: () =>

        set((state) => {

            if (state.history.length <= 1) {

                return state;

            }

            const newHistory = [...state.history];

            newHistory.pop();

            return {

                history: newHistory,

                currentFolder: newHistory[newHistory.length - 1],

            };

        }),

}));
