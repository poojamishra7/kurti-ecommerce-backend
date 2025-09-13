import { Request, Response } from "express";
import { Address } from "../models/Address";

export const listAddresses = async (req: Request, res: Response) => {
  const addresses = await Address.find({ user: req.user.id }).lean();
  res.json({ success: true, data: { addresses } });
};

export const addAddress = async (req: Request, res: Response) => {
  const address = await Address.create({ ...req.body, user: req.user.id });
  res.status(201).json({ success: true, data: { address } });
};

export const removeAddress = async (req: Request, res: Response) => {
  await Address.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  res.json({ success: true });
};
