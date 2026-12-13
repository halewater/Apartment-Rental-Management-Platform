import jwt from "jsonwebtoken";
import { createError } from "../utils/error.js";

//Here am I using Authorization header instead of Cookies (for simplicity)
export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  //Basic token is the standard way to send access tokens
  if (!authHeader || !authHeader.startsWith("Basic ")) {
    return next(createError(401, "You are not authenticated"));
  }

  //this takes away the space in "Basic "
  const token = authHeader.split(" ")[1];

  if (!token) {
    return next(createError(401, "You are not authenticated"));
  }

  if (!process.env.JWT_SECRET) {
    return next(createError(500, "JWT_SECRET is not configured"));
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return next(createError(403, "Invalid or expired token"));
    }

    req.user = user;
    next();
  });
};

export const authorizeRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(createError(403, "You are not authorized"));
    }

    next();
  };
};
