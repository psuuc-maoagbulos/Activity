const mongoose  = require('mongoose');

const UserAccountSchema = new mongoose.Schema(
{
  username:{type:String, required:[true, "Username is required"], minlength:[3, "Username must be at least 3 characters long"], unique: true},
  password:{type:String, required:[true, "Password is required"], minlength:[6, "password must be at least 6 characters"]},
},
{
  timestamps:true
}
);

module.exports = mongoose.model('UserAccount', UserAccountSchema);