import { ZONAS, TIPOS } from '../config/catalogos.js';
import { ENV } from '../config/env.js';

const ALLOWED_IMAGE_MIME = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_IMAGE_FILE_BYTES = 5 * 1024 * 1024;
const MAX_DATA_URL_LENGTH = 65000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Verifica si una URL de imagen es segura para renderizar en atributos <img src>.
 * Permite HTTPS, HTTP local de desarrollo, orígenes explícitos en ENV y Data URLs rasterizados (jpeg/png/webp).
 */
export function isSafeImageUrl(rawUrl, extraAllowedOrigins = ENV.ALLOWED_IMAGE_ORIGINS) {
  if (!rawUrl || !rawUrl.trim()) return true;
  const trimmed = rawUrl.trim();

  if (trimmed.startsWith('data:')) {
    return /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/i.test(trimmed);
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') return true;
    if (
      parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' ||
        parsed.hostname === '127.0.0.1' ||
        extraAllowedOrigins.includes(parsed.origin))
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function getSafeImageSrc(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  return isSafeImageUrl(trimmed) ? trimmed : '';
}

export function validatePuestoForm(fields) {
  const errors = {};

  if (!fields.nombre?.trim()) {
    errors.nombre = 'El nombre del puesto es obligatorio.';
  }
  if (!fields.platilloTipico?.trim()) {
    errors.platilloTipico = 'El platillo típico es obligatorio.';
  }
  if (!ZONAS.includes(fields.zona)) {
    errors.zona = 'Selecciona una zona válida.';
  }
  if (!TIPOS.includes(fields.tipo)) {
    errors.tipo = 'Selecciona un tipo válido.';
  }
  if (!fields.descripcion?.trim()) {
    errors.descripcion = 'La descripción es obligatoria.';
  }
  if (fields.imagenUrl?.trim() && !isSafeImageUrl(fields.imagenUrl)) {
    errors.imagenUrl = 'Ingresa una URL válida (https://...) o sube una imagen JPEG, PNG o WebP.';
  }

  return errors;
}

export function validateLoginForm({ email, password }) {
  const errors = {};

  if (!email?.trim() || !EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }
  if (!password || password.length < 1) {
    errors.password = 'Ingresa tu contraseña.';
  }

  return errors;
}

export function validateRegisterForm({ nombre, email, username, password }) {
  const errors = {};

  if (!nombre?.trim()) {
    errors.nombre = 'El nombre es obligatorio.';
  }
  if (!email?.trim() || !EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }
  if (!username?.trim() || username.trim().length < 3) {
    errors.username = 'El nombre de usuario debe tener al menos 3 caracteres.';
  }
  if (!password || password.length < 6) {
    errors.password = 'La contraseña debe tener al menos 6 caracteres.';
  }

  return errors;
}

function drawResizedJpeg(img, maxDim, quality) {
  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, width, height);
  return canvas.toDataURL('image/jpeg', quality);
}

/**
 * Valida y comprime una imagen local a Data URL JPEG ligera compatible con el límite JSON del backend.
 */
export function compressImageFileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('No se seleccionó ningún archivo.'));
      return;
    }
    if (!ALLOWED_IMAGE_MIME.has(file.type)) {
      reject(new Error('Formato no permitido. Usa una imagen JPG, PNG o WebP.'));
      return;
    }
    if (file.size > MAX_IMAGE_FILE_BYTES) {
      reject(new Error('La imagen supera el límite de 5 MB.'));
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
      try {
        let dataUrl = drawResizedJpeg(img, 640, 0.72);
        if (dataUrl.length > MAX_DATA_URL_LENGTH) {
          dataUrl = drawResizedJpeg(img, 480, 0.55);
        }
        if (dataUrl.length > MAX_DATA_URL_LENGTH) {
          dataUrl = drawResizedJpeg(img, 360, 0.45);
        }
        resolve(dataUrl);
      } catch {
        reject(new Error('No se pudo procesar la imagen seleccionada.'));
      } finally {
        URL.revokeObjectURL(objectUrl);
      }
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('El archivo no es una imagen válida.'));
    };

    img.src = objectUrl;
  });
}
