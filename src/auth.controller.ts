import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';

export const login = (req: Request, res: Response) => {
    const user = { id: 1, name: 'Fabri', role: 'Dev' };

    // CREACIÓN DEL JWT (RFC 7519)
    const token = jwt.sign(user, '1234', { expiresIn: '1h' });

    // ENVIAR COMO COOKIE 
    res.cookie('token', token, {
        httpOnly: true, 
    });

    return res.json({ message: 'Login exitoso', token });
};

export const profile = (req: Request, res: Response) => {
    res.json({ 
        message: 'Sueltito JWT', 
        user: { 
            id: 1, 
            name: 'Fabri', 
            role: 'Dev Senior' 
        } 
    });
};