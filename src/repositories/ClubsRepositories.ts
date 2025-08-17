import { ClubsModel } from "../models/ClubsModel"
import fs from "fs"

const database: ClubsModel[] = JSON.parse(fs.readFileSync("src/data/clubs.json", "utf8")) as ClubsModel[]

export const findAllClubs = async (): Promise<ClubsModel[]> => {
    return database
}

export const findClubsById = async (
    id: number
): Promise<ClubsModel | undefined> => {
    return database.find(club => club.id === id)
}

export const insertClubs = async (clubs: ClubsModel) => {
    database.push(clubs)
}

export const deleteClubs = async (
    id: number
): Promise<ClubsModel | undefined> => {
    const index = database.findIndex(club => club.id === id);
    if (index === -1) {
        return undefined;
    }
    const [removedClub] = database.splice(index, 1);
    return removedClub;
}

export const updateClubs = async (
    id: number,
    updatedData: Partial<ClubsModel>
): Promise<ClubsModel | undefined> => {
    const index = database.findIndex(club => club.id === id);
    if (index === -1) {
        return undefined;
    }
    // Atualiza apenas os campos fornecidos em updatedData
    database[index] = { ...database[index], ...updatedData };
    return database[index];
};
