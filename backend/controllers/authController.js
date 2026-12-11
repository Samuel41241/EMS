import User from "../model/User.js";
import Employee from "../model/Employee.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

//to signup an admin

export const signupAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "Admin already exists",
      });
    }
    // to has password
    const hasedPassword = await bcrypt.hash(password, 10);
    // to generate 6 digits OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    // OTP expire
    const otpExpires = new Date(Date.now() + 15 * 60 * 1000); //15 minutes
    // creating user for the Database
    const user = await User.create({
      name,
      email,
      password: hasedPassword,
      role: "admin",
      isverified: false,
      verificationOtp: otp,
      verificationOtpExpires: otpExpires,
    });
    //  to send email that contains the otp
    sendOtpEmail(email, otp, name).catch((err) =>
      console.error("Error sending admin verification OTP email:", err),
    );
    res.status(201).json({
      message: "Admin registered successfully. Please verify your email",
      email: user.email,
    });
  } catch (error) {
    console.log("Signup Error:", err);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Login function

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        message: "User not found",
      });
    }
    if (!user.isverified) {
      return res.status(400).json({
        method: "Your account is not verified. Please verify your email",
        isverified: false,
        email: user.email,
      });
    }
    // to compare the password to an existing password

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }
    // the function that generates the token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "5d" },
    );
    const employee = await Employee.findOne({ workEmail: user.email });
    res.status(200).json({
      message: "You have logged in successfully",
      token,
      role: user.role,
      name: user.name,
      employeeId: employee ? employee.employeeId : undefined,
    });
  } catch (error) {
    console.log("Signup Error:", err);
    res.status(500).json({
      message: "Server Error",
    });
  }
};
