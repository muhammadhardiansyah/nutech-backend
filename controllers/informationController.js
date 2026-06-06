const db = require('../config/db');

exports.getBanners = async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT banner_name, banner_image, description FROM banners');
        res.status(200).json({ status: 0, message: "Sukses", data: rows });
    } catch (error) { res.status(500).json({ status: 500, message: "Internal Server Error", data: null }); }
};

exports.getServices = async (req, res) => {
    try {
        const [rows] = await db.execute('SELECT service_code, service_name, service_icon, service_tariff FROM services');
        res.status(200).json({ status: 0, message: "Sukses", data: rows });
    } catch (error) { res.status(500).json({ status: 500, message: "Internal Server Error", data: null }); }
};