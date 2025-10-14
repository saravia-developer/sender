import { Router } from "express";
import { emailController } from "./controllers/email.controllers.js";

class API {
  constructor() {
    this.router = Router();
    this.router.use("/email", emailController);
  }
}

export const api = new API().router;