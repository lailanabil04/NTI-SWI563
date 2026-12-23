import { allowedRoles } from "../models/user.model.js";

export const getRoleUpdateError = ({ requesterId, targetUserId, nextRole }) => {
  if (!nextRole || !allowedRoles.includes(nextRole)) {
    return {
      status: 400,
      message: "Unknown role"
    };
  }

  if (String(requesterId) === String(targetUserId)) {
    return {
      status: 400,
      message: "Admin cannot change their own role"
    };
  }

  return null;
};
