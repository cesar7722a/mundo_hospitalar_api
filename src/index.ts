import { bootStrap } from "./app.js";
import { configApp } from "./config/env.js";
import express from "express";

const app = express();
const config = configApp();

app.use(express.json());

app.listen(config.port);

bootStrap();
