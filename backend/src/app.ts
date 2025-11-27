// import express from "express";
// import logger from "morgan";
// import path from "path";
// import cookieParser from "cookie-parser";
// import dotenv from "dotenv";
// import cors from "cors";

// // routes
// import router from "@/router";

// // utils
// import {getApiVersion} from "@/utils";
// import {connectDatabase} from "@/db";

// dotenv.config();
// connectDatabase().then();

// const API_VERSION:string = getApiVersion();

// const app = express();

// // dev cors setup
// app.use(cors({
//   origin: "*",
//   credentials: false
// }));

// app.use(logger('dev'));
// app.use(express.json());
// app.use(express.urlencoded({ extended: false }));
// app.use(cookieParser());
// app.use(express.static(path.join(__dirname, 'public')));

// app.use(API_VERSION, router);

// export default app;

import express from "express";
import logger from "morgan";
import path from "path";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import cors from "cors";

// routes
import router from "@/router";

// utils
import {connectDatabase} from "@/db";

dotenv.config();
connectDatabase().then();

const app = express();

// dev cors setup
app.use(cors({
  origin: "http://localhost:4200",
  credentials: true
}));

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api', router);

export default app;