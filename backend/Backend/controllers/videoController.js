import Video from "../models/Video.js";
import Channel from "../models/Channel.js";
import { v4 as uuidv4 } from "uuid";

export const getVideos = async (req, res) => {
  // Search and filter
  const { q, category } = req.query;
  const filter = {};
  if (q) filter.title = { $regex: q, $options: "i" };
  if (category) filter.category = category;

  const videos = await Video.find(filter).populate("uploader", "username avatar").limit(200);
  res.json(videos);
};

export const getVideoById = async (req, res) => {
  const video = await Video.findById(req.params.id)
    .populate("uploader", "username avatar")
    .populate("comments");
  if (!video) return res.status(404).json({ message: "Video not found" });
  res.json(video);
};

export const createVideo = async (req, res) => {
  const { title, thumbnailUrl, videoUrl, description, category } = req.body;
  const video = new Video({
    videoId: uuidv4(),
    title,
    thumbnailUrl,
    videoUrl,
    description,
    category,
    uploader: req.user._id
  });
  await video.save();
  // Optionally add to channel if provided
  if (req.body.channelId) {
    const channel = await Channel.findById(req.body.channelId);
    if (channel) {
      channel.videos.push(video._id);
      await channel.save();
      video.channel = channel._id;
      await video.save();
    }
  }
  res.status(201).json(video);
};

export const updateVideo = async (req, res) => {
  const video = await Video.findById(req.params.id);
  if (!video) return res.status(404).json({ message: "Video not found" });
  if (!video.uploader.equals(req.user._id)) return res.status(403).json({ message: "Forbidden" });

  const fields = ["title","thumbnailUrl","videoUrl","description","category"];
  fields.forEach(f => { if (req.body[f] !== undefined) video[f] = req.body[f]; });
  await video.save();
  res.json(video);
};

export const deleteVideo = async (req, res) => {
  const video = await Video.findById(req.params.id);
  if (!video) return res.status(404).json({ message: "Video not found" });
  if (!video.uploader.equals(req.user._id)) return res.status(403).json({ message: "Forbidden" });

  await video.remove();
  // remove from channel list if present
  if (video.channel) {
    await Channel.findByIdAndUpdate(video.channel, { $pull: { videos: video._id }});
  }
  res.json({ message: "Video removed" });
};

export const likeVideo = async (req, res) => {
  const video = await Video.findById(req.params.id);
  if (!video) return res.status(404).json({ message: "Video not found" });
  video.likes += 1;
  await video.save();
  res.json({ likes: video.likes });
};

export const dislikeVideo = async (req, res) => {
  const video = await Video.findById(req.params.id);
  if (!video) return res.status(404).json({ message: "Video not found" });
  video.dislikes += 1;
  await video.save();
  res.json({ dislikes: video.dislikes });
};
