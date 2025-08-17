import { Router }from "express"
import { deletePlayer, GetPlayer, getPlayerById, postPlayer, updatePlayer } from "./controllers/playersController";
import { GetClubs, getClubsById, postClubs, deleteClubs, updateClubs } from "./controllers/clubsController";

const router = Router()

router.get("/players", GetPlayer);
router.get("/players/:id", getPlayerById)
router.post("/players", postPlayer)
router.delete("/players/:id", deletePlayer)
router.patch("/players/:id", updatePlayer)
router.get("/clubes", GetClubs)
router.get("/clubes/:id", getClubsById)
router.post("/clubes", postClubs)
router.delete("/clubes/:id", deleteClubs)
router.patch("/clubes/:id", updateClubs)
export default router;