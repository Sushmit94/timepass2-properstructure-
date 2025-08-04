const userModel = require('../models/User');
const bcrypt = require('bcrypt');

const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const existingUser = await userModel.findOne({ email });
        if (existingUser) {
            return res.status(400).send("❌ A user with this email already exists.");
        }

        const salt = await bcrypt.genSalt(10);
        const hash = await bcrypt.hash(password, salt);

        const user = await userModel.create({ name, email, password: hash });
        res.status(201).send(user);
    } catch (err) {
        res.status(500).send("🚨 Server Error: " + err.message);
    }
};

const getHomePage = (req, res) => {
    res.render("index");
};

const getdashboard = (req,res) => {
    res.render("dashboard");
}

module.exports = { registerUser, getHomePage, getdashboard };
