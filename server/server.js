const express = require("express");
const axios = require("axios");
const cheerio = require("cheerio");
const cors = require("cors");
const { chromium } = require("playwright");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/metadata", async (req, res) => {
  try {
    let { url } = req.body;

    if (!url) {
      return res.status(400).json({
        error: "Missing URL",
      });
    }

    // Automatically prepend https://
    if (!/^https?:\/\//i.test(url)) {
      url = `https://${url}`;
    }

    const response = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
          "Accept":
          "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        "Cache-Control": "no-cache",
        "Upgrade-Insecure-Requests": "1",
        "Referer": "https://www.google.com/",
      },
      validateStatus: () => true,
      timeout: 50000,
    });

    if(response.status === 403) {
      console.log('gundam launching')
      const browser = await chromium.launch({
        headless: true
      })

      const page = await browser.newPage();
      
      await page.goto(url, {
        waitUntil: "domcontentloaded"
      })

      const metadata = await page.evaluate(() => ({
        title:
        document.querySelector('meta[property="og:title"]')?.content ||
        document.title,
    
      description:
        document.querySelector('meta[property="og:description"]')?.content ||
        document.querySelector('meta[name="description"]')?.content,
      }))

      title = metadata.title
      description = metadata.description

      await browser.close()
    }

    let title, description;

    const $ = cheerio.load(response.data);

    title =
      $('meta[property="og:title"]').attr("content") ||
      $("title").text() ||
      "";

    description =
      $('meta[property="og:description"]').attr("content") ||
      $('meta[name="description"]').attr("content") ||
      "";


    res.json({
      url,
      title: title.trim(),
      description: description.trim(),
    });
  } catch (err) {
    console.error(err.message);

    res.status(500).json({
      error: "Unable to fetch metadata.",
    });
  }
});

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});