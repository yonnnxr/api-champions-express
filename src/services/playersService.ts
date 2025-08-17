import { PlayerModel } from "../models/PlayerModel"
import { deletePlayer, findAllPlayer, findPlayersById, insertPlayer, updatePlayer } from "../repositories/PlayersRepositories"
import { BadRequest, created, deleted, noContent, ok } from "../utils/httpHelper"

let response =  null
export const GetPlayerService = async () => {
    const data = await findAllPlayer()
    
    if (data) {
        response = await ok(data)
    }else {
        response = await noContent()
    }
    
    return response
}

export const getPlayerByIdService = async (id: number) => {
    const data = await findPlayersById(id)

    if (data) {
        response = ok(data)
    }else {
        response = noContent()
    }

    return response
}

export const deletePlayerByIdService = async (id: number) => {
    const data = await deletePlayer(id)

    if (data) {

        response = deleted()

    }else {
        response = noContent()
    }

    return response
}

export const createPlayerService = async(player: PlayerModel) => {
    if (player && Object.keys(player).length > 0){
        await insertPlayer(player)
        response = created()
    }else{
        response = BadRequest()
    }
    
    return response
}

export const updatePlayerByIdService = async(id: number, playerData: Partial<PlayerModel>) => {
    const data = await updatePlayer(id, playerData)

    if (data) {
        response = ok(data)

    }else {
        response = noContent()
    }

    return response

}