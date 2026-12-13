import { bootStrap } from "./app.js";
import { configApp } from "./config/env.js";
import express from "express";

const app = express();

app.use(express.json());

const config = configApp();

app.listen(config.port);

bootStrap();
