const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.name === "ValidationError") {
    return res.status(400).json({
      message: err.message
    });
  }

  if (err.name === "CastError") {
    return res.status(400).json({
      message: "Invalid task ID or data format"
    });
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "Invalid JSON format"
    });
  }

  res.status(500).json({
    message: "Internal server error"
  });
};

module.exports = errorHandler;