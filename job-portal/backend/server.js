const express = require("express");
const multer = require("multer");
const csv = require("csv-parser");
const fs = require("fs");
const cors = require("cors");
const jobRoutes = require("./routes/jobs");

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "text/csv") {
      cb(null, true);
    } else {
      cb(new Error("Only CSV files allowed"), false);
    }
  }
});

app.post("/upload", upload.single("csv_file"), (req, res) => {
  const results = [];
  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (data) => results.push(data))
    .on("end", () => {
      fs.unlinkSync(req.file.path);
      res.json({
        message: "CSV uploaded successfully",
        rows: results.length,
        data: results
      });
    });
});

app.use("/api/jobs", jobRoutes);

app.listen(8000, () => {
  console.log("Server running on port 8000");
});
