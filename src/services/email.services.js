import { Resend } from "resend";
import { env } from "../config/env";

class EmailServices {
  constructor() {
    this.resend = new Resend(env.apiKey.resend);
  }

  async sendEMail({ from, to, subject, html }) {
    try {
      return this.resend.emails.send({
        from,
        to,
        subject,
        html,
      });
    } catch (error) {
      throw Error("El envio de correo a fallado")
    }
  }
}

export const emailServices = new EmailServices();
