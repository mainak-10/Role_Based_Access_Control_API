const data = require("../models/userSchema");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../config/jwt");

const regLog = {

  register: async (req, res) => {
    try {
      const { name, email, password, role } = req.body;
      const chk1 = await data.findOne({email });
      if (chk1) {
        return res.status(400).json({ msg: "Email already exists" });
      }

      let salt = bcrypt.genSaltSync(10);
      let encryptedPwd = bcrypt.hashSync(password, salt);
      const studDate = new data({
        name: name,
        email: email,
        password: encryptedPwd,
        role: role
      });
      let result = await studDate.save();
      if (result) {
        return res.status(201).json({ msg: "registered successfully ",result:result });
      } else {
        res.status(401).json({ msg: "failed registration" });
      }

      const playload = {
        id: result._id,
        role: result.role
      };

      const token = generateToken(playload);
      res.status(200).json({ token: token });
    } catch (error) {
      console.log(err);
      res.status(500).json({ error: "Internal server error" });
    }
  },
  
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      // 1️⃣ Find user by email
      const user = await data.findOne({ email:email });
      if (!user) {
        return res.status(400).json({ msg: "Invalid email or password" });
      }

      // 2️⃣ Compare password
      const isMatch = bcrypt.compareSync(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ msg: "Invalid email or password" });
      }

      // 3️⃣ Generate JWT token
      const payload = { id: user._id, role: user.role };
      const token = generateToken(payload);

      // 4️⃣ Return success with token
      res.status(200).json({ msg: "Login successful", token });

    } catch (err) {
      console.log(err);
      res.status(500).json({ error: "Internal server error" });
    }
  }
  

}

module.exports = regLog;