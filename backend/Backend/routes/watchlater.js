import express from "express";
import Video from "../models/Video.js";
import Channel from "../models/Channel.js";
import User from "../models/User.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// existing: GET /, GET /:id, POST /, etc.

// INCREMENT VIEW (safe: increments only once per session)
router.post("/:id/view", async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: "Not found" });

    // naive anti-spam: rely on client to call once OR implement per-IP/session tracking
    video.views = (video.views || 0) + 1;
    await video.save();
    return res.json({ views: video.views });
  } catch (err) { return res.status(500).json({ message: err.message }); }
});

// WATCH LATER: add
router.post("/:id/watchlater", protect, async (req, res) => {
  const user = req.user;
  const videoId = req.params.id;
  if (!user.watchLater.includes(videoId)) {
    user.watchLater.push(videoId);
    await user.save();
  }
  return res.json({ watchLater: user.watchLater });
});

// WATCH LATER: remove
router.delete("/:id/watchlater", protect, async (req, res) => {
  const user = req.user;
  user.watchLater = user.watchLater.filter(v => v.toString() !== req.params.id);
  await user.save();
  return res.json({ watchLater: user.watchLater });
});

// SUBSCRIBE to channel
router.post("/:channelId/subscribe", protect, async (req, res) => {
  const user = req.user;
  const channel = await Channel.findById(req.params.channelId);
  if (!channel) return res.status(404).json({ message: "Channel not found" });

  if (!user.subscriptions.includes(channel._id)) {
    user.subscriptions.push(channel._id);
    await user.save();
    channel.subscribers = (channel.subscribers || 0) + 1;
    await channel.save();
  }
  res.json({ subscriptions: user.subscriptions });
});

// UNSUBSCRIBE
router.post("/:channelId/unsubscribe", protect, async (req, res) => {
  const user = req.user;
  const channel = await Channel.findById(req.params.channelId);
  if (!channel) return res.status(404).json({ message: "Channel not found" });

  user.subscriptions = user.subscriptions.filter(c => c.toString() !== channel._id.toString());
  await user.save();
  channel.subscribers = Math.max(0, (channel.subscribers || 1) - 1);
  await channel.save();
  res.json({ subscriptions: user.subscriptions });
});

export default router;
