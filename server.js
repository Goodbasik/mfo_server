import express from "express";
import admin from "firebase-admin";
import cors from "cors";
import fs from "fs";

// Загружаем service-account.json (его нужно заменить на настоящий из Firebase)
const serviceAccount = JSON.parse(
  fs.readFileSync("./service-account.json", "utf8")
);

// Инициализация Firebase Admin SDK
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const app = express();
app.use(cors());
app.use(express.json());

// Проверочный маршрут
app.get("/", (req, res) => {
  res.send("MFO Push Server is running!");
});

// Основной маршрут для отправки пуша при ответе на сообщение
app.post("/sendReply", async (req, res) => {
  try {
    const { token, title, body } = req.body;

    if (!token || !title || !body) {
      return res.status(400).json({ error: "Missing token, title or body" });
    }

    const message = {
      token,
      notification: {
        title,
        body
      }
    };

    await admin.messaging().send(message);

    return res.json({ success: true });
  } catch (e) {
    console.error("FCM error:", e);
    return res.status(500).json({ error: "FCM send error" });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Push server running on port ${PORT}`));
