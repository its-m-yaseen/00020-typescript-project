import type { Request, Response, NextFunction } from "express";
import type {ParamsDictionary} from 'express-serve-static-core'

export  function asyncHandler<T extends ParamsDictionary> (
    controller: (
        req: Request<T>,
        res: Response,
        next: NextFunction,
    ) => Promise<void>,
) {
    return async function (req: Request<T>, res: Response, next: NextFunction) {
        try {
           await controller(req, res, next);
        } catch (error) {
            res.status(500).json({ error: "Internal Server Error" });
        }
    };
}
