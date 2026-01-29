import { app, setupPromise } from "../server";

export default async (req: any, res: any) => {
    await setupPromise;
    app(req, res);
};
