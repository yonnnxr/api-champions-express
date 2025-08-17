import express, {Request, Response} from "express";
import { GetClubsService } from "../services/clubsService";
import { getClubsByIdService } from "../services/clubsService";
import { createClubsService } from "../services/clubsService";
import { deleteClubsByIdService } from "../services/clubsService";
import { updateClubsByIdService } from "../services/clubsService";

export const GetClubs = async (req: Request, res: Response) => {
    const httpResponse = await GetClubsService();


    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const getClubsById = async (req:Request, res: Response) => {
    const id = parseInt(req.params.id)
    const httpResponse = await getClubsByIdService(id)
    res.status(httpResponse.statusCode).json(httpResponse.body)
}

export const postClubs = async(req:Request, res: Response) => {
    const BodyValue = req.body
    const httpResponse = await createClubsService(BodyValue)

    res.status(httpResponse.statusCode).json(httpResponse.body)

}

export const deleteClubs = async(req:Request, res: Response) => {
    const id = parseInt(req.params.id)
    const httpResponse = await deleteClubsByIdService(id)

    res.status(httpResponse.statusCode).json(httpResponse.body)

}

export const updateClubs = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const body = req.body;
    const httpResponse = await updateClubsByIdService(id, body);

    res.status(httpResponse.statusCode).json(httpResponse.body);
}