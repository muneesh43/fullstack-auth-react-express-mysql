import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) return res.status(403).json("No token");

  const token = authHeader.split(" ")[1]; // 🔥 remove 'Bearer'

  jwt.verify(token, "secret123", (err, decoded) => {
    if (err) return res.status(401).json("Unauthorized");

    req.userId = decoded.id;
    next();
  });
};
