import { Request, Response } from "express";
import { validationResult } from "express-validator";
import { User } from "../models/User";
import { signAccessToken, signRefreshToken, verifyRefreshToken } from "../utils/jwt";

export const register = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  const { name, email, password, mobile } = req.body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ success: false, message: "Email already in use" });
  const user = await User.create({ name, email, password, mobile });
  const accessToken = signAccessToken({ id: user._id, role: user.role });
  const refreshToken = signRefreshToken({ id: user._id, role: user.role });
  res
    .cookie("accessToken", accessToken, { httpOnly: true, sameSite: "lax" })
    .cookie("refreshToken", refreshToken, { httpOnly: true, sameSite: "lax" })
    .json({ success: true, data: { user: { id: user._id, name: user.name, email: user.email, role: user.role } } });
};

export const login = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ success: false, message: "Invalid credentials" });
  const ok = await user.comparePassword(password);
  if (!ok) return res.status(401).json({ success: false, message: "Invalid credentials" });
  const accessToken = signAccessToken({ id: user._id, role: user.role });
  const refreshToken = signRefreshToken({ id: user._id, role: user.role });
  res
    .cookie("accessToken", accessToken, { httpOnly: true, sameSite: "lax" })
    .cookie("refreshToken", refreshToken, { httpOnly: true, sameSite: "lax" })
    .json({ success: true });
};

export const refresh = async (req: Request, res: Response) => {
  const token = req.cookies?.refreshToken;
  if (!token) return res.status(401).json({ success: false, message: "Unauthorized" });
  try {
    const decoded = verifyRefreshToken(token);
    const accessToken = signAccessToken({ id: decoded.id, role: decoded.role });
    res.cookie("accessToken", accessToken, { httpOnly: true, sameSite: "lax" }).json({ success: true });
  } catch {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }
};

export const me = async (req: Request, res: Response) => {
  const user = await User.findById(req.user.id).select("-password");
  res.json({ success: true, data: { user } });
};

export const logout = async (_req: Request, res: Response) => {
  res.clearCookie("accessToken").clearCookie("refreshToken").json({ success: true });
};
