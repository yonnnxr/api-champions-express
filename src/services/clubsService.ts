import { ClubsModel } from "../models/ClubsModel"
import { deleteClubs, findAllClubs, findClubsById, insertClubs, updateClubs } from "../repositories/ClubsRepositories"
import { BadRequest, created, deleted, noContent, ok } from "../utils/httpHelper"

let response =  null
export const GetClubsService = async () => {
    const data = await findAllClubs()
    
    if (data) {
        response = await ok(data)
    }else {
        response = await noContent()
    }
    
    return response
}

export const getClubsByIdService = async (id: number) => {
    const data = await findClubsById(id)

    if (data) {
        response = ok(data)
    }else {
        response = noContent()
    }

    return response
}

export const deleteClubsByIdService = async (id: number) => {
    const data = await deleteClubs(id)

    if (data) {

        response = deleted()

    }else {
        response = noContent()
    }

    return response
}

export const createClubsService = async(clubs: ClubsModel) => {
    if (clubs && Object.keys(clubs).length > 0){
        await insertClubs(clubs)
        response = created()
    }else{
        response = BadRequest()
    }
    
    return response
}

export const updateClubsByIdService = async(id: number, clubsData: Partial<ClubsModel>) => {
    const data = await updateClubs(id, clubsData)

    if (data) {
        response = ok(data)

    }else {
        response = noContent()
    }

    return response

}