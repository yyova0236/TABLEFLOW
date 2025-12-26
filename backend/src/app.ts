/// <reference path="./types/express.d.ts" />

import express from "express";
import logger from "morgan";
import path from "path";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import cors from "cors";

// routes
import router from "@/router";

// utils
import {getApiVersion, getClientAddress} from "@/utils";
import {connectDatabase} from "@/db";

dotenv.config();
connectDatabase().then();

const API_VERSION:string = getApiVersion();
const CLIENT: string = getClientAddress();

const app = express();

// postman cors setup
// app.use(cors({
//   origin: "*",
//   credentials: false
// }));

console.log('CLIENT =', CLIENT);
// dev cors setup
app.use(cors({
  origin: CLIENT,
  credentials: true
}));

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use(API_VERSION, router);

export default app;