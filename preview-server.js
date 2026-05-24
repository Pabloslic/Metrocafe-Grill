// Small local preview server for this static website.
const http = require("http");
const fs = require("fs");
const path = require("path");

// Serve files from the same folder as this script.
const root = __dirname;

// Use PORT from the environment when provided; otherwise default to 5174.
const port = Number(process.env.PORT || 5174);

// Basic content types so the browser interprets each file correctly.
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
};

http
  .createServer((request, response) => {
    // Convert "/" to "index.html" so the homepage loads at the server root.
    const requestedPath = decodeURIComponent(request.url.split("?")[0]);
    const filePath = path.normalize(path.join(root, requestedPath === "/" ? "index.html" : requestedPath));

    // Block attempts to request files outside the project folder.
    if (!filePath.startsWith(root)) {
      response.writeHead(403);
      response.end("Forbidden");
      return;
    }

    // Read the requested file and return it to the browser.
    fs.readFile(filePath, (error, data) => {
      if (error) {
        // Missing files receive a standard 404 response.
        response.writeHead(404);
        response.end("Not found");
        return;
      }

      // Send the file with the correct content type.
      response.writeHead(200, {
        "Content-Type": types[path.extname(filePath)] || "application/octet-stream",
      });
      response.end(data);
    });
  })
  .listen(port, "127.0.0.1", () => {
    // Log the preview URL when the server starts successfully.
    console.log(`Preview available at http://127.0.0.1:${port}`);
  });
