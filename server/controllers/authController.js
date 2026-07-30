const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { getCodeforcesProfile } = require("../services/codeforcesService");

// REGISTER
async function register(req, res) {
  const { email, password, cfHandle } = req.body;

  if (!email || !password || !cfHandle) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  try {
    // Check if email already exists
    const existingUser = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    // Check if Codeforces handle exists
    try {
      await getCodeforcesProfile(cfHandle);
    } catch {
      return res.status(400).json({
        success: false,
        message: "Invalid Codeforces Handle",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save user
    await pool.query(
      "INSERT INTO users(email,password,cf_handle) VALUES($1,$2,$3)",
      [email, hashedPassword, cfHandle]
    );

    res.json({
      success: true,
      message: "User registered successfully",
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
}

// LOGIN
async function login(req, res) {

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and Password required",
    });
  }

  try {

    const result = await pool.query(
      "SELECT * FROM users WHERE email=$1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const user = result.rows[0];

    const match = await bcrypt.compare(
      password,
      user.password
    );

    if (!match) {
      return res.status(400).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      "mysecretkey",
      {
        expiresIn: "7d",
      }
    );

    res.json({
      success: true,
      token,
      cfHandle: user.cf_handle,
      message: "Login Successful",
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }

}

module.exports = {
  register,
  login,
};