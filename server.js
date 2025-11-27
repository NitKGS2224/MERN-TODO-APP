import express from "express"
import cors from "cors"
import questionRouter from "./routes/questionRoute.js"
import { connectDB } from "./Database/database.js";


const app = express();
 await connectDB()
app.use(cors({
  origin: "*",
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']

}))
app.use(express.json())

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Q&A API Server!' });
});


app.use("/api/questions", questionRouter)

const PORT = 8080

app.listen(PORT, () => {

  console.log(`server is running in Port in  http://localhost:${PORT}`);

})

