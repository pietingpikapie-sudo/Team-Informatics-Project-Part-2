// 1. ALL REQUIRED MODULE IMPORTS AT THE VERY TOP
const path = require('path');
const http = require("http");
const fs = require("fs");
const { exec } = require("child_process");
const mongoose = require('mongoose');

// 2. DEFINE YOUR DATABASE DATA MODEL SCHEMAS
const taskSchema = new mongoose.Schema({
  title: String,
  status: String,
  createdAt: { type: Date, default: Date.now }
});

const Task = mongoose.model('Task', taskSchema);

// 3. SERVER CONFIGURATION VARIABLES
const PORT = 3000;
const connectionString = "mongodb+srv://mairdten_db_user:f99PlEriybvLfMUX@cluster0.yoqckd1.mongodb.net/TeamInformatics?appName=Cluster0";

const mimeTypes = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

// 4. HTTP REQUEST HANDLER ENGINE
const server = http.createServer((req, res) => {
  let filePath = "." + req.url;
  if (filePath === "./") filePath = "./index.html";

  const ext = String(path.extname(filePath)).toLowerCase();
  const contentType = mimeTypes[ext] || "application/octet-stream";

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === "ENOENT") {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 Not Found</h1>", "utf-8");
      } else {
        res.writeHead(500, { "Content-Type": "text/html" });
        res.end("<h1>500 Server Error</h1>", "utf-8");
      }
    } else {
      res.writeHead(200, { "Content-Type": contentType });
      res.end(content);
    }
  });
});

// 5. CONNECT TO MONGODB ATLAS AND SEED DATA
mongoose.connect(connectionString)
  .then(async () => {
    console.log('✅ Successfully connected to MongoDB Atlas');

    // Run data insertion script test payload
    try {
      await Task.deleteMany({});
      
      const testTask = new Task({
        title: "Verify Database Connection Assignment",
        status: "Completed Successfully"
      });
      
      await testTask.save();
      console.log('🚀 Test data entry successfully saved to your cloud cluster!');
    } catch (err) {
      console.error('❌ Failed to write test data:', err);
    }

    // Launch server connection interface loops
    server.listen(PORT, () => {
      const url = `http://localhost:${PORT}`;
      console.log(`Team Informatics app is running at ${url}`);

      let command;
      if (process.platform === "win32") {
        command = `start "" "${url}"`;
      } else if (process.platform === "darwin") {
        command = `open "${url}"`;
      } else {
        command = `xdg-open "${url}"`;
      }

      exec(command, (err) => {
        if (err) {
          console.log("Could not open browser automatically. Open the URL manually.");
        }
      });
    });
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1); 
  });