import User from "../models/user.model.js";
import { getRoleUpdateError } from "../services/roleRules.service.js";

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUserRole = async (req, res) => {
  try {
    const roleError = getRoleUpdateError({
      requesterId: req.user._id,
      targetUserId: req.params.id,
      nextRole: req.body.role
    });

    if (roleError) {
      return res.status(roleError.status).json({ message: roleError.message });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role: req.body.role },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User role updated successfully",
      user
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
