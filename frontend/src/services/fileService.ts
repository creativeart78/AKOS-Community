import type { FileNode } from "../types/file";

export const ROOT_FOLDER = "/workspace";

const sampleFolders: FileNode[] = [
  {
    name: "Sample Project",
    path: "/workspace/sample-project",
    isDirectory: true,
    itemCount: 0,
  },
  {
    name: "Design Assets",
    path: "/workspace/design-assets",
    isDirectory: true,
    itemCount: 0,
  },
];

export async function getFiles(
  folderPath: string = ROOT_FOLDER
): Promise<FileNode[]> {
  if (folderPath === ROOT_FOLDER) {
    return sampleFolders;
  }

  return [];
}
