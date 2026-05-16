"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const prisma_1 = require("../lib/prisma");
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// GET /api/posts - all posts feed
router.get('/', auth_1.authMiddleware, async (_req, res) => {
    try {
        const posts = await prisma_1.prisma.post.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                author: {
                    select: { id: true, username: true, bio: true },
                },
            },
        });
        res.json(posts);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
// POST /api/posts - create post
router.post('/', auth_1.authMiddleware, async (req, res) => {
    const { content } = req.body;
    if (!content || !content.trim()) {
        res.status(400).json({ error: 'content is required' });
        return;
    }
    if (!req.userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
    }
    try {
        const post = await prisma_1.prisma.post.create({
            data: { content: content.trim(), authorId: req.userId },
            include: {
                author: {
                    select: { id: true, username: true, bio: true },
                },
            },
        });
        res.status(201).json(post);
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
// DELETE /api/posts/:id
router.delete('/:id', auth_1.authMiddleware, async (req, res) => {
    const { id } = req.params;
    if (!req.userId) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
    }
    try {
        const post = await prisma_1.prisma.post.findUnique({ where: { id } });
        if (!post) {
            res.status(404).json({ error: 'Post not found' });
            return;
        }
        if (post.authorId !== req.userId) {
            res.status(403).json({ error: 'Forbidden' });
            return;
        }
        await prisma_1.prisma.post.delete({ where: { id } });
        res.status(204).send();
    }
    catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});
exports.default = router;
