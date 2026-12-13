import multer from 'multer';
import path from 'path';
import fs from 'fs';

const uploadDir = path.resolve('uploads', 'puestos');
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, uploadDir);
    },
    filename: (_req, file, cb) => {
        const safeName = file.originalname
            .trim()
            .replace(/[^a-zA-Z0-9._-]/g, '_')
            .slice(-100);
        cb(null, `${Date.now()}_${safeName}`);
    },
});

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

const fileFilter = (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
        return cb(new Error('Formato no permitido. Usa JPEG, PNG o WEBP.'));
    }
    cb(null, true);
};

export const uploadImagenPuesto = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 },
});