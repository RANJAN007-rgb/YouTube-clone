import Channel from "../models/Channel.js";
import Video from "../models/Video.js";
import User from "../models/User.js";

export const createChannel = async (req, res) => {
  const { channelName, description, channelBanner } = req.body;
  const owner = req.user._id;
  const channel = new Channel({ channelName, description, channelBanner, owner });
  await channel.save();
  // add channel to user
  await User.findByIdAndUpdate(owner, { $push: { channels: channel._id } });
  res.status(201).json(channel);
};

export const getChannel = async (req, res) => {
  const channel = await Channel.findById(req.params.id).populate("videos");
  if (!channel) return res.status(404).json({ message: "Channel not found" });
  res.json(channel);
};

