import express from "express";
import path from "node:path";

const app = express();
const port = Number(process.env.PORT ?? 3000);
const publicDir = path.resolve(process.cwd(), "dist/public");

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
