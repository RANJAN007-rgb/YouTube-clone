
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });

export const register = async (req, res) => {
  const { username, email, password, avatar } = req.body;
  if (!username || !email || !password) return res.status(400).json({ message: "Missing fields" });
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "User exists" });

  const user = await User.create({ username, email, password, avatar });
  res.status(201).json({
    _id: user._id, username: user.username, email: user.email, avatar: user.avatar,
    token: generateToken(user._id)
  });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const u = await User.findOne({ email });
  if (u && (await u.matchPassword(password))) {
    return res.json({
      _id: u._id, username: u.username, email: u.email, avatar: u.avatar, token: generateToken(u._id)
    });
  }
  res.status(401).json({ message: "Invalid credentials" });
};
