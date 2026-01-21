import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../config/db.js";

export const register = (req, res) => {
  const { name, email, phone, college, password } = req.body;

  const hashedPassword = bcrypt.hashSync(password, 10);

  const sql =
    "INSERT INTO users (name, email, phone, college, password) VALUES (?, ?, ?, ?, ?)";

  db.query(sql, [name, email, phone, college, hashedPassword], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "User registered successfully" });
  });
};
//login
export const login = (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email=?", [email], (err, data) => {
    if (err || data.length === 0)
      return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = bcrypt.compareSync(password, data[0].password);
    if (!isMatch)
      return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: data[0].id }, "secret123", {
      expiresIn: "1d",
    });

    res.json({ token });
  });
};
//profile
export const profile = (req, res) => {
  db.query(
    "SELECT id,name,email,phone,college FROM users WHERE id=?",
    [req.userId],
    (err, data) => {
      if (err) return res.status(500).json(err);
      res.json(data[0]);
    }
  );
};
