import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactFormSchema } from "@shared/schema";
import axios from "axios";
import { ZodError } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form endpoint - sends message to Telegram
  app.post("/api/contact", async (req, res) => {
    try {
      // Validate request body
      const validatedData = contactFormSchema.parse(req.body);
      
      const { name, phone, message } = validatedData;

      // Get Telegram credentials from environment variables
      const botToken = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;

      if (!botToken || !chatId) {
        console.error("Telegram credentials not configured");
        return res.status(500).json({ 
          success: false, 
          message: "Сервис временно недоступен. Пожалуйста, попробуйте позже или свяжитесь с нами по WhatsApp." 
        });
      }

      // Format message for Telegram
      const telegramMessage = `
🔔 <b>Новая заявка с сайта WELLZA</b>

👤 <b>Имя:</b> ${name}
📱 <b>Телефон:</b> ${phone}
💬 <b>Сообщение:</b>
${message}

⏰ <i>${new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Bishkek' })}</i>
      `.trim();

      // Send message to Telegram
      const telegramApiUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
      
      await axios.post(telegramApiUrl, {
        chat_id: chatId,
        text: telegramMessage,
        parse_mode: 'HTML'
      });

      res.json({ 
        success: true, 
        message: "Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время." 
      });
    } catch (error) {
      console.error("Error sending contact form:", error);
      
      if (error instanceof ZodError) {
        // Validation error
        const firstError = error.issues[0];
        return res.status(400).json({ 
          success: false, 
          message: firstError?.message || "Пожалуйста, проверьте правильность заполнения формы" 
        });
      }

      res.status(500).json({ 
        success: false, 
        message: "Произошла ошибка при отправке сообщения. Пожалуйста, попробуйте позже." 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
