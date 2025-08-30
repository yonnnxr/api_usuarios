import { Router } from "express";
import type { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../db.js";
import dotenv from "dotenv";
import { authMiddleware } from "../middleware/auth.js";
import type { AuthRequest } from "../middleware/auth.js";

dotenv.config();

const router = Router();
const secret = process.env.JWT_SECRET;
const expires = process.env.JWT_EXPIRES || "1h";

if (!secret) {
    throw new Error("JWT_SECRET não configurado");
}

declare global {
    namespace Express {
        interface Request {
            user: any;
        }
    }
}

router.post("/register", async (req: Request, res: Response) => {
    try {
        const {name, email, password} = req.body;

        const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
        if ((rows as any[]).length > 0) {
            return res.status(400).json({message: "El email ya está registrado"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await pool.query("INSERT INTO users (name, email, password) VALUES (?, ?, ?)", [name, email, hashedPassword]);

        res.status(201).json({message: "Usuario registrado correctamente"});
    } catch (error) {
        console.error(error);
        res.status(500).json({message: "Erro ao cadastrar o usuário"});
    }
});

router.post("/login", async (req: Request, res: Response) => {
    try {
        const {email, password} = req.body;

        const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);

        const user = (rows as any[])[0];
        if (!user) {
            return res.status(401).json({message: "Email ou senha inválidos"});
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({message: "Email ou senha inválidos"});
        }
        const token = jwt.sign({id: user.id}, secret!, {expiresIn: expires as any});
        res.json({accessToken: token, tokenType: "Bearer"});
    } catch (error) {
        console.error(error);
        res.status(500).json({message: "Erro ao fazer login"});
    }
});

router.get("/me", authMiddleware, async (req: AuthRequest, res: Response) => {
    try {
        const [rows] = await pool.query("SELECT id, name, email, created_at FROM users WHERE id = ?", [req.user.id]);
        const user = (rows as any[])[0];
        
        if (!user) {
            return res.status(404).json({ message: "Usuário não encontrado" });
        }
        
        res.json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erro ao buscar dados do usuário" });
    }
});

export default router;