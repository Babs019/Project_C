import express from "express"
import mongoose from "mongoose"
import dotenv from "dotenv"
import cors from "cors"
import { Router } from "./routes/routes.js";


const app = express();
dotenv.config();
app.use(express.json());
app.use(cors());

app.use('/', Router);



// create a db in your mongo and use the db name here
mongoose.connect(`mongodb://127.0.0.1:27017/${process.env.DB_NAME}`)
  .then(() => console.log('DB Connected Successfully!'))
  .catch((error) => console.log('Error connecting to database:', error.message));

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})