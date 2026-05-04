const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({
    ism: String,
    familiya: String,
    yosh: Number,
    email: String,
    parol: String 
}
)

module.exports = mongoose.model("User", UserSchema)