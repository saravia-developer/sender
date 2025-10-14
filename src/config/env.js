import { config } from "dotenv";
config();

export const env = {
  port: proccess.env.PORT,
  apiKey: {
    resend: proccess.env.API_KEY_RESEND
  }
}