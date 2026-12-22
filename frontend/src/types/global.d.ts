export {};

declare global {

    interface Window {

        akos: {

            version: string;

            readFolder(folderPath: string): Promise<{

                name: string;
                path: string;
                isDirectory: boolean;

            }[]>;

        };

    }

}