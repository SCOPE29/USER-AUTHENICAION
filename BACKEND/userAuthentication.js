const fs = require("fs");
const cors = require("cors");
const path = require("path");
const fsPromises = require("fs").promises;
const bcrypt = require("bcrypt");
const express = require("express");
const app = express();
const port = process.env.PORT || 3500;
app.use(express.json());
app.use(cors());

app.post(["/register"], async (req, res) => {
  try {
    const { userName, password } = req.body;
    console.log(userName, password);
    if (!userName || !password) {
      return res.status(400).json({ message: "No value added" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const infoDir = path.join(__dirname, "..", "info");
    const infoFile = path.join(infoDir, "info.json");

    await fsPromises.mkdir(infoDir, { recursive: true });
    const details = { username: userName, password: hashedPassword };
    let users = [];
    try {
      const existingData = await fsPromises.readFile(infoFile, "utf8");
      users = JSON.parse(existingData);
    } catch (err) {
      if (err.code === "ENOENT") {
        users = [];
      } else {
        throw err;
      }
    }
    users.push(details);

    // Save updated users
    await fsPromises.writeFile(
      infoFile,
      JSON.stringify(users, null, 2),
      "utf8",
    );
    return res.status(201).json({
      message: "Registration successful",
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
