import express, {Request, Response} from "express";
import { createPlayerService, deletePlayerByIdService, getPlayerByIdService, GetPlayerService, updatePlayerByIdService } from "../services/playersService";
import { noContent } from "../utils/httpHelper";

export const GetPlayer = async (req: Request, res: Response) => {
    const httpResponse = await GetPlayerService();


    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const getPlayerById = async (req:Request, res: Response) => {
    const id = parseInt(req.params.id)
    const httpResponse = await getPlayerByIdService(id)
    res.status(httpResponse.statusCode).json(httpResponse.body)
}

export const postPlayer = async(req:Request, res: Response) => {
    const BodyValue = req.body
    const httpResponse = await createPlayerService(BodyValue)

    res.status(httpResponse.statusCode).json(httpResponse.body)

}

export const deletePlayer = async(req:Request, res: Response) => {
    const id = parseInt(req.params.id)
    const httpResponse = await deletePlayerByIdService(id)

    res.status(httpResponse.statusCode).json(httpResponse.body)

}

export const updatePlayer = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const body = req.body;
    const httpResponse = await updatePlayerByIdService(id, body);

    res.status(httpResponse.statusCode).json(httpResponse.body);
}