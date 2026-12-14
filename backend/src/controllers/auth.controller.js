import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

function generarToken(user) {
    return jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );
}

export async function registrar(req, res, next) {
    try{
        const nombre = req.body.nombre;
        const username = req.body.username;
        const email = req.body.email?.trim().toLowerCase();
        const password = req.body.password;

        if (!nombre || !username || !email || !password) {
            return res.status(400).json({ message: 'Todos los campos son obligatorios' });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: 'La contraseña debe tener al menos 6 caracteres' });
        }

        const existe = await User.findOne({ $or: [{ email }, {username}]});
        if (existe) {
            return res.status(400).json({ message: 'El correo o nombre de usuario ya esta registrado' });
        }

        const enc = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, enc);

        const user = await User.create({
            nombre,
            username,
            email,
            password: hashPassword,
            role: 'user',
        });

        const token = generarToken(user);

        res.status(201).json({
            token,
            user: {
                id: user._id,
                nombre: user.nombre,
                username: user.username,
                email: user.email,
                role: user.role,
            },
        });
    }catch (err){
        if (err.name === 'ValidationError') {
            return res.status(400).json({ message: err.message });
        }
        next(err);
    }
}

export async function login(req, res, next) {
    try{
        const email = req.body.email?.trim().toLowerCase();
        const password = req.body.password;

        if (!email || !password) {
            return res.status(401).json({ message: 'Información de acceso incorrecta.' });
        }

        const correo = await User.findOne({ email });
        if (!correo) {
            return res.status(401).json({ message: 'Información de acceso incorrecta.' });
        }

        const passwordValido = await bcrypt.compare(password, correo.password);
        if (!passwordValido) {
            return res.status(401).json({ message: 'Información de acceso incorrecta.' });
        }

        const token = generarToken(correo);

        res.json({
            token,
            user: {
                id: correo._id,
                nombre: correo.nombre,
                username: correo.username,
                email: correo.email,
                role: correo.role,
            },
        });
    }catch (err) {
        next(err);
    }
}