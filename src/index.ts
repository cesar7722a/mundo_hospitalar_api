import { bootStrap } from "./app.js";
import { configApp } from "./config/env.js";
import express from "express";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();
const config = configApp();

app.use(express.json());
app.use(errorMiddleware);
app.listen(config.port);

bootStrap();
