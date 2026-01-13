import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose";
import cors from "cors"
import todoRouter from "./routers/todoRouter.js"


dotenv.config();
const app = express();
const PORT = process.env.PORT || 4040;

app.use(cors());
app.use(express.json());


mongoose.connect(process.env.MONGOOSE_URI)
.then(()=> console.log("MongoDB Connect Successfully"))
.catch((err)=> console.log(err));


app.use("/api/todo", todoRouter);

app.get("/", (req, res) => {
    res.send("Backend running on Vercel 🚀");
});

app.listen(PORT,()=>{
  console.log(`Server is Runing http://localhost:${PORT}`)
})




//OlcP0goMkSlxCipt
//mongodb+srv://dasharathkumar1303_db_user:OlcP0goMkSlxCipt@cluster0.zack67u.mongodb.net/?appName=Cluster0
