import express from "express";
import cors from "cors"
import { isDBConnected } from "./shared/db.js";
const app = express();

app.use(express.json())
app.use(cors({ origin: 'http://localhost:5173' }))

app.get('/health', (req, res) => {
    const DBStatus = isDBConnected()
    res.status(200).json({status: "Ok", db: DBStatus})
})

export default app;
