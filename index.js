import express, { json, urlencoded } from "express";
import { api } from "./src/api.js";
import fs from "node:fs"
import { env } from "./src/config/env.js";
import cors from "cors";

const app = express();
const PORT = env.port;
const apiVersion = JSON.parse(fs.readFileSync("./package.json", "utf-8")).version;

app.use(json());
app.use(urlencoded({ extended: true }));
app.use(cors());

app.use("/v1", api);

app.listen(PORT, () => {

  console.log(`--------------------------------------------------------------`);
  console.log(`------------ Application running in port: ${PORT} ------------`);
  console.log(`---------------- Application version: ${apiVersion} ----------------`);
  console.log(`--------------------------------------------------------------`);

})