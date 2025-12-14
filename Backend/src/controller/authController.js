// Controller for handling all authentication logic (Register, Login)
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/user.modles');

// @route   POST api/auth/register
// @desc    Register a new user and assign a unique username
// @access  Public
exports.register = async (req, res) => {
  const { name, email, password, role } = req.body;

  try {
    // 1. Check if user already exists by email
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ msg: 'User already exists with this email' });
    }

    // 2. Generate a unique username
    let baseUsername = name.toLowerCase().replace(/\s+/g, '');
    let username = baseUsername;
    let usernameCounter = 1;
    let usernameExists = await User.findOne({ username });

    // Check for uniqueness and regenerate if necessary
    while (usernameExists) {
      username = baseUsername + usernameCounter;
      usernameExists = await User.findOne({ username });
      usernameCounter++;
      if (usernameCounter > 10) { // Safety break
        throw new Error('Could not generate unique username.');
      }
    }
    
    // 3. Create new user instance
    user = new User({
      name,
      email,
      password,
      username,
      role,
    });

    // 4. Hash Password
    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    // 5. Save user to database
    await user.save();

    // 6. Return JWT (for immediate login)
    const payload = {
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: 360000 }, // Token expires in a long time for testing
      (err, token) => {
        if (err) throw err;
        // Respond with the token and the unique username
        res.json({ 
          token, 
          msg: 'Registration successful!',
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            username: user.username, // Send the unique username back
            role: user.role
          }
        });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ msg: 'Server Error during registration' });
  }
};

// @route   POST api/auth/login
// @desc    Authenticate user & get token (using email OR username)
// @access  Public
exports.login = async (req, res) => {
  const { identifier, password } = req.body; // identifier can be email or username

  try {
    // 1. Find user by email OR username
    let user = await User.findOne({ 
      $or: [{ email: identifier }, { username: identifier }] 
    });

    if (!user) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    // 2. Check password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid Credentials' });
    }

    // 3. Return JWT
    const payload = {
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
      },
    };

    jwt.sign(
      payload,
      process.env.JWT_SECRET,
      { expiresIn: 360000 },
      (err, token) => {
        if (err) throw err;
        res.json({ 
          token, 
          msg: 'Login successful!',
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            username: user.username,
            role: user.role
          }
        });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error during login');
  }
};
