const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.register = async (req, res) => {
    try {
        const { email, first_name, last_name, password } = req.body;
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({ status: 102, message: "Paramter email tidak sesuai format", data: null });
        }
        if (!password || password.length < 8) {
             return res.status(400).json({ status: 102, message: "Panjang password minimal 8 karakter", data: null });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        await db.execute(
            'INSERT INTO users (email, first_name, last_name, password) VALUES (?, ?, ?, ?)',
            [email, first_name, last_name, hashedPassword]
        );
        res.status(200).json({ status: 0, message: "Registrasi berhasil silahkan login", data: null });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') return res.status(400).json({ status: 102, message: "Email sudah terdaftar", data: null });
        res.status(500).json({ status: 500, message: "Internal Server Error", data: null });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (rows.length === 0) return res.status(401).json({ status: 103, message: "Username atau password salah", data: null });

        const user = rows[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ status: 103, message: "Username atau password salah", data: null });

        const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '12h' });
        res.status(200).json({ status: 0, message: "Login Sukses", data: { token } });
    } catch (error) { res.status(500).json({ status: 500, message: "Internal Server Error", data: null }); }
};

exports.getProfile = async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT email, first_name, last_name, profile_image FROM users WHERE id = ?', [req.user.id]);
        res.status(200).json({ status: 0, message: "Sukses", data: rows[0] });
    } catch (error) { res.status(500).json({ status: 500, message: "Internal Server Error", data: null }); }
};

exports.updateProfile = async (req, res) => {
    try {
        const { first_name, last_name } = req.body;
        await db.execute('UPDATE users SET first_name = ?, last_name = ? WHERE id = ?', [first_name, last_name, req.user.id]);
        
        const [rows] = await db.execute('SELECT email, first_name, last_name, profile_image FROM users WHERE id = ?', [req.user.id]);
        res.status(200).json({ status: 0, message: "Update Pofile berhasil", data: rows[0] });
    } catch (error) { res.status(500).json({ status: 500, message: "Internal Server Error", data: null }); }
};

exports.updateProfileImage = async (req, res) => {
    if (!req.file) return res.status(400).json({ status: 102, message: "File tidak ditemukan", data: null });
    try {
        const hostUrl = `${req.protocol}://${req.get('host')}`;
        const imageUrl = `${hostUrl}/uploads/${req.file.filename}`;
        
        await db.execute('UPDATE users SET profile_image = ? WHERE id = ?', [imageUrl, req.user.id]);
        const [rows] = await db.execute('SELECT email, first_name, last_name, profile_image FROM users WHERE id = ?', [req.user.id]);
        
        res.status(200).json({ status: 0, message: "Update Profile Image berhasil", data: rows[0] });
    } catch (error) { res.status(500).json({ status: 500, message: "Internal Server Error", data: null }); }
};