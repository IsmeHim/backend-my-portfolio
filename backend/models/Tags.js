const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TagSchema = new Schema({
    name: {
        type: String,
        required: true, //บังคับจำเป็นต้องมี
        unique: true,
        trim: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Tag', TagSchema);