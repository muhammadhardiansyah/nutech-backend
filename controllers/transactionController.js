const db = require('../config/db');

exports.getBalance = async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT balance FROM users WHERE id = ?', [req.user.id]);
        res.status(200).json({ status: 0, message: "Get Balance Berhasil", data: { balance: rows[0].balance } });
    } catch (error) { res.status(500).json({ status: 500, message: "Internal Server Error", data: null }); }
};

exports.topup = async (req, res) => {
    try {
        const { top_up_amount } = req.body;
        if (top_up_amount <= 0 || isNaN(top_up_amount)) {
            return res.status(400).json({ status: 102, message: "Paramter amount hanya boleh angka dan tidak boleh lebih kecil dari 0", data: null });
        }

        await db.execute('UPDATE users SET balance = balance + ? WHERE id = ?', [top_up_amount, req.user.id]);
        
        const invoiceNumber = `INV${Date.now()}`;
        await db.execute(
            'INSERT INTO transactions (invoice_number, user_id, transaction_type, description, total_amount) VALUES (?, ?, ?, ?, ?)',
            [invoiceNumber, req.user.id, 'TOPUP', 'Top Up balance', top_up_amount]
        );

        const [rows] = await db.execute('SELECT balance FROM users WHERE id = ?', [req.user.id]);
        res.status(200).json({ status: 0, message: "Top Up Balance berhasil", data: { balance: rows[0].balance } });
    } catch (error) { res.status(500).json({ status: 500, message: "Internal Server Error", data: null }); }
};

exports.payment = async (req, res) => {
    const connection = await db.getConnection(); 
    try {
        const { service_code } = req.body;

        const [services] = await connection.execute('SELECT * FROM services WHERE service_code = ?', [service_code]);
        if (services.length === 0) return res.status(400).json({ status: 102, message: "Service atau Layanan tidak ditemukan", data: null });
        const service = services[0];

        await connection.beginTransaction();

        const [users] = await connection.execute('SELECT balance FROM users WHERE id = ? FOR UPDATE', [req.user.id]);
        const user = users[0];

        if (user.balance < service.service_tariff) {
            await connection.rollback();
            return res.status(400).json({ status: 108, message: "Saldo tidak mencukupi", data: null });
        }

        await connection.execute('UPDATE users SET balance = balance - ? WHERE id = ?', [service.service_tariff, req.user.id]);

        const invoiceNumber = `INV${Date.now()}`;
        await connection.execute(
            'INSERT INTO transactions (invoice_number, user_id, transaction_type, description, total_amount) VALUES (?, ?, ?, ?, ?)',
            [invoiceNumber, req.user.id, 'PAYMENT', service.service_name, service.service_tariff]
        );

        await connection.commit(); 

        res.status(200).json({
            status: 0,
            message: "Transaksi berhasil",
            data: { invoice_number: invoiceNumber, service_code: service.service_code, service_name: service.service_name, transaction_type: 'PAYMENT', total_amount: service.service_tariff, created_on: new Date() }
        });
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ status: 500, message: "Internal Server Error", data: null });
    } finally { connection.release(); }
};

exports.getHistory = async (req, res) => {
    try {
        const limit = req.query.limit ? parseInt(req.query.limit) : 0;
        const offset = req.query.offset ? parseInt(req.query.offset) : 0;

        let query = 'SELECT invoice_number, transaction_type, description, total_amount, created_on FROM transactions WHERE user_id = ? ORDER BY created_on DESC';
        const params = [req.user.id];

        if (limit > 0) {
            query += ' LIMIT ? OFFSET ?';
            params.push(limit, offset);
        }

        const [records] = await db.execute(query, params);
        res.status(200).json({ status: 0, message: "Get History Berhasil", data: { offset, limit, records } });
    } catch (error) { res.status(500).json({ status: 500, message: "Internal Server Error", data: null }); }
};