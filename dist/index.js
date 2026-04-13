// server/_core/index.ts
import express from "express";
import path from "node:path";
var app = express();
var port = Number(process.env.PORT ?? 3e3);
var publicDir = path.resolve(process.cwd(), "dist/public");
app.use(express.static(publicDir));
app.get(/.*/, (_req, res) => {
  res.sendFile(path.join(publicDir, "index.html"), (err) => {
    if (err) {
      res.status(500).send("Server error");
    }
  });
});
app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});
