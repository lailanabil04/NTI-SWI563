import mongoose from "mongoose";

const validateUserId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      message: "Invalid user ID"
    });
  }

  next();
};

export default validateUserId;
