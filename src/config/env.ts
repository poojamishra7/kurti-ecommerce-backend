import dotenv from "dotenv";
dotenv.config();

export const env = {
  PORT: process.env.PORT ? Number(process.env.PORT) : 4000,
  NODE_ENV: process.env.NODE_ENV || "development",
  CLIENT_URL: process.env.CLIENT_URL || "http://localhost:4200",
  MONGO_URI: process.env.MONGO_URI || "mongodb+srv://poojahmishra2000:m5mnlmn6or00X6J2@cluster0.xoewadn.mongodb.net/DPTwist?retryWrites=true&w=majority&appName=Cluster0",
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET || "dev_access_secret",
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET || "dev_refresh_secret",
  JWT_ACCESS_EXPIRES: process.env.JWT_ACCESS_EXPIRES || "15m",
  JWT_REFRESH_EXPIRES: process.env.JWT_REFRESH_EXPIRES || "7d",
  RAZORPAY_KEY_ID: process.env.RAZORPAY_KEY_ID || "",
  RAZORPAY_KEY_SECRET: process.env.RAZORPAY_KEY_SECRET || "",
  CURRENCY: process.env.CURRENCY || "INR",
  GST_PERCENT: Number(process.env.GST_PERCENT || 5),
  UPLOAD_DIR: process.env.UPLOAD_DIR || "./uploads"
};
