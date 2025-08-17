import { PlayerModel } from "../models/PlayerModel"
import fs from "fs"

const database: PlayerModel[] = JSON.parse(fs.readFileSync("src/data/players.json", "utf8")) as PlayerModel[]

export const findAllPlayer = async (): Promise<PlayerModel[]> => {
    return database
}

export const findPlayersById = async (
    id: number
): Promise<PlayerModel | undefined> => {
    return database.find(player => player.id === id)
}

export const insertPlayer = async (player: PlayerModel) => {
    database.push(player)
}

export const deletePlayer = async (
    id: number
): Promise<PlayerModel | undefined> => {
    const index = database.findIndex(player => player.id === id);
    if (index === -1) {
        return undefined;
    }
    const [removedPlayer] = database.splice(index, 1);
    return removedPlayer;
}

export const updatePlayer = async (
    id: number,
    updatedData: Partial<PlayerModel>
): Promise<PlayerModel | undefined> => {
    const index = database.findIndex(player => player.id === id);
    if (index === -1) {
        return undefined;
    }
    // Atualiza apenas os campos fornecidos em updatedData
    database[index] = { ...database[index], ...updatedData };
    return database[index];
};