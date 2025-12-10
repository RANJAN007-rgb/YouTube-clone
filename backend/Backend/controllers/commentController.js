import Comment from "../models/Comment.js";
import Video from "../models/Video.js";
import { v4 as uuidv4 } from "uuid";

export const addComment = async (req, res) => {
  const { text } = req.body;
  const video = await Video.findById(req.params.videoId);
  if (!video) return res.status(404).json({ message: "Video not found" });

  const comment = new Comment({
    commentId: uuidv4(),
    video: video._id,
    user: req.user._id,
    text
  });
  await comment.save();
  video.comments.push(comment._id);
  await video.save();
  res.status(201).json(comment);
};

export const getCommentsForVideo = async (req, res) => {
  const comments = await Comment.find({ video: req.params.videoId }).populate("user", "username avatar");
  res.json(comments);
};

export const updateComment = async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) return res.status(404).json({ message: "Comment not found" });
  if (!comment.user.equals(req.user._id)) return res.status(403).json({ message: "Forbidden" });
  comment.text = req.body.text || comment.text;
  await comment.save();
  res.json(comment);
};

export const deleteComment = async (req, res) => {
  const comment = await Comment.findById(req.params.id);
  if (!comment) return res.status(404).json({ message: "Comment not found" });
  if (!comment.user.equals(req.user._id)) return res.status(403).json({ message: "Forbidden" });
  await comment.remove();
  await Video.findByIdAndUpdate(comment.video, { $pull: { comments: comment._id }});
  res.json({ message: "Comment removed" });
};
