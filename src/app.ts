import express, {json} from "express";
import router from "./routes";
import cors from "cors";

function createApp() {
    const app = express();
    app.use(json())
    app.use("/", router)

    app.use(cors({
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
        allowedHeaders: ["Content-Type", "Authorization"]
    }))
    
    return app
}

export default createApp;