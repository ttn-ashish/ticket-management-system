const commentService = require('../services/commentService');

const addComment = async (req, res) => {
  const comment = await commentService.addComment(req.params.id, req.body);
  res.status(201).json({ success: true, data: comment });
};

module.exports = { addComment };
