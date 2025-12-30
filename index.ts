#!/usr/bin/env node

import { Command } from "commander";
import express from "express";
import fs from "fs";
import path from "path";
import open from "open";

const program = new Command();

program
  .command("open")
  .requiredOption("--file <path>")
  .action(({ file }) => {
    const absPath = path.resolve(file);
    const data = JSON.parse(fs.readFileSync(absPath, "utf8"));

    const app = express();
    const port = 5173;

    const webDir = path.join(__dirname, "web");

    app.use(express.json());
    app.use(express.static(webDir));

    app.get("/api/data", (_, res) => {
      res.json(data);
    });

    app.post("/api/save", (req, res) => {
      fs.writeFileSync(absPath, JSON.stringify(req.body, null, 2));
      res.sendStatus(200);
    });

    app.get("*", (_, res) => {
      res.sendFile(path.join(webDir, "index.html"));
    });

    app.listen(port, () => {
      open(`http://localhost:${port}`);
      console.log(`Opened editor for ${absPath}`);
    });
  });

program.parse(process.argv);
