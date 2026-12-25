
import { readFile, writeFile, mkdir } from "fs/promises";
import { createServer } from "http";
import path from "path";
import crypto from "crypto";

const PORT = 8000;

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "data.json");
const PUBLIC_DIR = path.join(process.cwd(), "public");

// Read stored URLs
const loadLinks = async () => {
  try {
    const data = await readFile(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    if (error.code === "ENOENT") {
      await mkdir(DATA_DIR, { recursive: true });
      await writeFile(DATA_FILE, JSON.stringify({}, null, 2));
      return {};
    }
    throw error;
  }
};

// Save URLs
const saveLinks = async (links) => {
  await writeFile(DATA_FILE, JSON.stringify(links, null, 2));
};

// Generate a random shortcode
const generateShortCode = (length = 6) => {
  return crypto.randomBytes(4).toString("hex").slice(0, length);
};

// Serve static files
const serveFile = async (res, filePath, contentType) => {
  try {
    const data = await readFile(filePath);
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  } catch (error) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Page Not Found");
  }
};

// Handle incoming requests
const server = createServer(async (req, res) => {
  const links = await loadLinks();

  // GET requests
  if (req.method === "GET") {

    if (req.url === "/") {
      return serveFile(
        res,
        path.join(PUBLIC_DIR, "index.html"),
        "text/html"
      );
    }

    if (req.url === "/style.css") {
      return serveFile(
        res,
        path.join(PUBLIC_DIR, "style.css"),
        "text/css"
      );
    }

    if (req.url === "/api/links") {
      res.writeHead(200, {
        "Content-Type": "application/json"
      });
      return res.end(JSON.stringify(links));
    }

    // Redirect shortened URL
    const shortCode = req.url.slice(1);

    if (links[shortCode]) {
      res.writeHead(302, {
        Location: links[shortCode]
      });
      return res.end();
    }

    res.writeHead(404, { "Content-Type": "text/plain" });
    return res.end("Short URL not found");
  }

  // POST request to shorten URL
  if (req.method === "POST" && req.url === "/shorten") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", async () => {
      try {
        const { url, shortCode } = JSON.parse(body);

        // Validate URL
        let parsedUrl;

        try {
          parsedUrl = new URL(url);
        } catch {
          res.writeHead(400, {
            "Content-Type": "application/json"
          });
          return res.end(JSON.stringify({
            error: "Invalid URL"
          }));
        }

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
          res.writeHead(400, {
            "Content-Type": "application/json"
          });
          return res.end(JSON.stringify({
            error: "Only HTTP and HTTPS URLs are allowed"
          }));
        }

        let finalShortCode = shortCode?.trim();

        // Generate shortcode if not provided
        if (!finalShortCode) {
          do {
            finalShortCode = generateShortCode();
          } while (links[finalShortCode]);
        } else {
          // Validate custom shortcode
          if (!/^[a-zA-Z0-9_-]+$/.test(finalShortCode)) {
            res.writeHead(400, {
              "Content-Type": "application/json"
            });
            return res.end(JSON.stringify({
              error: "Shortcode can only contain letters, numbers, - and _"
            }));
          }

          // Check duplicate custom shortcode
          if (links[finalShortCode]) {
            res.writeHead(409, {
              "Content-Type": "application/json"
            });
            return res.end(JSON.stringify({
              error: "Shortcode already exists. Please choose another."
            }));
          }
        }

        // Store URL
        links[finalShortCode] = url;

        await saveLinks(links);

        res.writeHead(201, {
          "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
          message: "URL shortened successfully",
          shortCode: finalShortCode,
          shortUrl: `http://localhost:${PORT}/${finalShortCode}`,
          originalUrl: url
        }));

      } catch (error) {
        res.writeHead(500, {
          "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
          error: "Internal Server Error"
        }));
      }
    });

    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Route not found");
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
