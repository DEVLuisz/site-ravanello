import express from "express";
import multer from "multer";

import { sendContactEmail } from "../controllers/contactController.js";
import { cooldownMiddleware } from "../middlewares/cooldown.js";
import { tokenMiddleware } from "../middlewares/token.js";
import { originMiddleware } from "../middlewares/origin.js";
import { HttpError } from "../utils/httpError.js";

const router = express.Router();

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 2 * 1024 * 1024, // 2MB
    files: 1,
    fields: 20,
    fieldSize: 10 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowedMimeTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    // Navegadores em Windows sem Office costumam mandar .doc/.docx como tipo
    // genérico. Nesse caso o tipo vem da extensão; o conteúdo real ainda é
    // conferido depois por isFileContentValid (assinatura do arquivo).
    const genericTypes = ["", "application/octet-stream"];
    const ext = (file.originalname.match(/\.([a-z0-9]+)$/i)?.[1] || "").toLowerCase();
    const mimeByExtension = {
      pdf: "application/pdf",
      doc: "application/msword",
      docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    };

    if (genericTypes.includes(file.mimetype) && mimeByExtension[ext]) {
      file.mimetype = mimeByExtension[ext];
    }

    if (!allowedMimeTypes.includes(file.mimetype)) {
      return cb(new HttpError(400, "Tipo de arquivo inválido. Envie PDF, DOC ou DOCX."));
    }

    cb(null, true);
  }
});

router.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Rota de contato funcionando 🚀"
  });
});

router.post(
  "/",
  originMiddleware,
  tokenMiddleware,
  cooldownMiddleware,
  upload.single("curriculo"),
  sendContactEmail
);

export default router;
