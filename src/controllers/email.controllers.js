import { Router } from "express";
import { emailServices } from "../services/email.services.js";

class EmailController {
  constructor() {
    this.router = Router();
    this.router.post("/send", this.sendEmail);
  }

  async sendEmail(req, res) {
    try {
      const infoEmail = req.body;
      const { data } = await emailServices.sendEMail(infoEmail);

      res
        .status(200)
        .json({ success: true, message: "Email enviado con éxito", id: data.id });
    } catch (error) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
}

export const emailController = new EmailController().router;