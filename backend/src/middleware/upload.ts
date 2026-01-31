import multer from "multer";
import path from "path";
import { InvalideIdError } from "@/utils/errors";

const avatarStorage = multer.diskStorage({
  destination: path.join(__dirname, '..', 'public', 'uploads', 'avatars'),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

const dishPhotoStorage = multer.diskStorage({
  destination: path.join(__dirname, '..', 'public', 'uploads', 'dish'),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`);
  },
});

const fileFilter: multer.Options["fileFilter"] = (_req, file, cb) => {
  if (!file.mimetype.startsWith("image/")) {
    cb(new Error("Only image files are allowed (JPG, PNG, WebP, etc.)"));
    return;
  }
  
  // check file extension to prevent spoofing
  const allowedExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
  const ext = file.originalname.toLowerCase().substring(file.originalname.lastIndexOf('.'));
  if (!allowedExtensions.includes(ext)) {
    cb(new Error("File extension not allowed. Use: JPG, PNG, WebP, GIF"));
    return;
  }
  
  cb(null, true);
};

export const uploadAvatar = multer({
  storage: avatarStorage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB
  },
});

export const uploadDishPhoto = multer({
  storage: dishPhotoStorage,
  fileFilter,
  limits: {
    fileSize: 8 * 1024 * 1024, // 8MB
  }
})
