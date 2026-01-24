import fs from "fs";
import path from "path";
import Handlebars from "handlebars";
import nodemailer from "nodemailer";
import {SendBookingConfirmation, SendMailOptions} from "./mailer.types";

export class MailerService {
  private transporter;
  private readonly user;

  constructor() {
    const host = process.env.MAIL_HOST;
    const port = Number(process.env.MAIL_PORT);
    if (!host || !port) throw new Error("MAIL_HOST and MAIL_PORT must be defined");
    const secure = process.env.MAIL_SECURE === "true";
    const user = process.env.MAIL_USER;
    const pass = process.env.MAIL_PASS;
    const auth = user && pass ? { user, pass } : undefined;
    this.transporter = nodemailer.createTransport({
      host, port,
      secure, // true for 465, false for 587
      auth
    });
    this.user = user || "noreply@tableflow.com";
  }

  private getTemplate(templateName: string, context: any): string {
    const filePath = path.join(__dirname, "templates", templateName);
    const source = fs.readFileSync(filePath, "utf-8");
    const template = Handlebars.compile(source);
    return template(context);
  }

  async sendMail(mailData: SendMailOptions, personalData: SendBookingConfirmation) {
    try {
      const {htmlFileName, ...options} = mailData;
      const html = htmlFileName? this.getTemplate(htmlFileName, personalData): undefined;
      const from = `"TABLEFLOW" <${this.user}>`;
      const info = await this.transporter.sendMail({from, html, ...options});
      console.log("Message sent: %s", info.messageId);
      return info;
    } catch (err) {
      console.error("Mailer error:", err);
      throw new Error("Failed to send email");
    }
  }
}