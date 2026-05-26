import express from "express";
import fs from "fs/promises";
import path from "path";

const EXPORT_FILENAME = "design-data.json";
const OUTPUT_DIR = path.join(process.cwd(), "data");
const OUTPUT_PATH = path.join(OUTPUT_DIR, EXPORT_FILENAME);

export const createDesignExportRouter = () => {
  const router = express.Router();

  router.post("/api/design-export", async (req, res) => {
    const payload = req.body;

    if (!payload || typeof payload !== "object") {
      return res.status(400).send({ error: "Request body must be a JSON object." });
    }

    try {
      await fs.mkdir(OUTPUT_DIR, { recursive: true });
      await fs.writeFile(OUTPUT_PATH, JSON.stringify(payload, null, 2), "utf-8");

      return res.status(200).send({
        filename: EXPORT_FILENAME,
        filePath: OUTPUT_PATH,
        savedAt: new Date().toISOString(),
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to write export file.";
      return res.status(500).send({ error: message });
    }
  });

  return router;
};
