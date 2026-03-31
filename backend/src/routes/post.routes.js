import { Router } from "express";
import { z } from "zod";

import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { uploadImage } from "../middleware/upload.js";
import { Post } from "../models/Post.js";
import { Like } from "../models/Like.js";
import { Comment } from "../models/Comment.js";
import { AppError } from "../utils/errors.js";
import { createPostSchema, updatePostSchema, addCommentSchema } from "../validators/post.validators.js";

const router = Router();
const idParamSchema = z.object({ id: z.string().min(1) });

router.post("/", requireAuth, uploadImage.single("image"), async (req, res, next) => {
  try {
    const body = createPostSchema.parse(req.body);
    const image = req.file ? `/uploads/${req.file.filename}` : undefined;
    const post = await Post.create({
      userId: req.user._id,
      content: body.content,
      image
    });
    res.status(201).json({ post });
  } catch (e) {
    next(e);
  }
});

router.get("/", requireAuth, async (req, res, next) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .populate({ path: "userId", select: "name profileImage role" });
    res.json({ posts });
  } catch (e) {
    next(e);
  }
});

router.get("/:id", requireAuth, async (req, res, next) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const post = await Post.findById(id).populate({ path: "userId", select: "name profileImage role" });
    if (!post) throw new AppError("Post not found", 404);
    res.json({ post });
  } catch (e) {
    next(e);
  }
});

router.put("/:id", requireAuth, uploadImage.single("image"), async (req, res, next) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const data = updatePostSchema.parse(req.body);
    const post = await Post.findById(id);
    if (!post) throw new AppError("Post not found", 404);
    if (post.userId.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      throw new AppError("Forbidden", 403);
    }

    if (data.content) post.content = data.content;
    if (req.file) post.image = `/uploads/${req.file.filename}`;
    await post.save();
    res.json({ post });
  } catch (e) {
    next(e);
  }
});

router.delete("/:id", requireAuth, async (req, res, next) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const post = await Post.findById(id);
    if (!post) throw new AppError("Post not found", 404);
    if (post.userId.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      throw new AppError("Forbidden", 403);
    }
    await Like.deleteMany({ postId: id });
    await Comment.deleteMany({ postId: id });
    await Post.findByIdAndDelete(id);
    res.json({ message: "Post deleted" });
  } catch (e) {
    next(e);
  }
});

// Like/unlike (toggle)
router.post("/:id/like", requireAuth, async (req, res, next) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const post = await Post.findById(id);
    if (!post) throw new AppError("Post not found", 404);

    const existing = await Like.findOne({ postId: id, userId: req.user._id });
    if (existing) {
      await Like.findByIdAndDelete(existing._id);
      post.likes = post.likes.filter((x) => x.toString() !== existing._id.toString());
      await post.save();
      return res.json({ liked: false });
    }

    const like = await Like.create({ postId: id, userId: req.user._id });
    post.likes.push(like._id);
    await post.save();
    res.json({ liked: true });
  } catch (e) {
    next(e);
  }
});

router.post("/:id/comment", requireAuth, async (req, res, next) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const body = addCommentSchema.parse(req.body);
    const post = await Post.findById(id);
    if (!post) throw new AppError("Post not found", 404);

    const comment = await Comment.create({ postId: id, userId: req.user._id, message: body.message });
    post.comments.push(comment._id);
    await post.save();
    res.status(201).json({ comment });
  } catch (e) {
    next(e);
  }
});

router.get("/:id/likes", requireAuth, async (req, res, next) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const likes = await Like.find({ postId: id })
      .sort({ createdAt: -1 })
      .populate({ path: "userId", select: "name profileImage" });
    res.json({ likes });
  } catch (e) {
    next(e);
  }
});

router.get("/:id/comments", requireAuth, async (req, res, next) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    const comments = await Comment.find({ postId: id })
      .sort({ createdAt: -1 })
      .populate({ path: "userId", select: "name profileImage" });
    res.json({ comments });
  } catch (e) {
    next(e);
  }
});

// Admin: delete any post quickly (optional helper)
router.delete("/admin/:id", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const { id } = idParamSchema.parse(req.params);
    await Like.deleteMany({ postId: id });
    await Comment.deleteMany({ postId: id });
    const post = await Post.findByIdAndDelete(id);
    if (!post) throw new AppError("Post not found", 404);
    res.json({ message: "Post deleted (admin)" });
  } catch (e) {
    next(e);
  }
});

export default router;

