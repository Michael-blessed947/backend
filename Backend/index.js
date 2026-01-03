import express from 'express'
import dotenv from "dotenv";
// import connectDB from "./src/config/database.js";
// import app from "./src/config/app.js";
import mongoose from "mongoose";
dotenv.config();

const app = express()

app.use(express.json())

mongoose
  .connect('mongodb+srv://michaelmwanfi2003_db_user:IB5a3OCA8D681OiH@cluster0.los945u.mongodb.net/?appName=Cluster0')
  .then(() => {
    console.log("App cconnected to db");
  })
  .catch((error) => {
    console.error(error);
  });

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});
