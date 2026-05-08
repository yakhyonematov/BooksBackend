const User = require("../models/User");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken")

const { registerSchema, loginSchema } = require("../validators/userValidator");

exports.createUser = async (req, res) => {
    try {
        const newUser = await User.create(req.body)
        res.status(201).json(newUser)

    } catch (error) {
        res.status(500).json(`Muammo shunaqa bo'lyapti: ${error.message}`)
    }
}

exports.getUsers = async (req, res) => {
    const users = await User.find()
    res.json(users)
}

 exports.profile = async (req, res) => {
    res.status(200).json({
        message: "Himoyalangan profile page",
        user: req.user
    })
 }

exports.registerUser = async (req, res) => {
  try {
    const validation = registerSchema.safeParse(req.body);

    if (!validation.success) {
      res.status(400).json(validation.error);
    }

    const { ism, familiya, yosh, email, parol } = req.body;

    const existingEmail = await User.findOne({ email });

    if (existingEmail) {
      res
        .status(400)
        .json({ message: "Foydalanuvchi avval ro'yxatdan o'tgan!" });
    }

    const hashedPassword = await bcrypt.hash(parol, 10);

    const newUser = await User.create({
      ism,
      familiya,
      yosh,
      email,
      parol: hashedPassword,
    });

    const { parol: _, ...userWithoutPassword } = newUser.toObject();
    res.status(201).json({
      message: "Succesfully registered",
      user: userWithoutPassword,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json(error.message);
  }
};

exports.loginUser = async (req, res) => {
  try {
    const validation = loginSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        message: validation.error.errors,
      });
    }

    const { email, parol } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      res
        .status(404)
        .json({ message: "Bu email mavjud emas, registratsiya qiling!" });
    }

    const isMatch = await bcrypt.compare(parol, user.parol);

    if (!isMatch) {
      res.status(400).json({ message: "Login yoki parol xato!" });
    }

    const token = generateToken(user);
    res.status(200).json({
      message: "Login successful",
      token, // token clientga yuboriladi
    });

    const { parol: _, ...userWithoutPassword } = user.toObject();
    res
      .status(200)
      .json({ message: "Login qilindi!", user: userWithoutPassword });
  } catch (error) {
    res.status(500).json(error.message);
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    res.status(200).json({
      message: "Book deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
    });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    if (!user) {
      res.status(404).json({ message: "Bunday foydalanuvchi topilmadi!" });
    }

    res.status(200).json(book);
  } catch (error) {
    res.status(500).json({ message: "Xato databazaga yoki serverga bog'liq!" });
  }
};


