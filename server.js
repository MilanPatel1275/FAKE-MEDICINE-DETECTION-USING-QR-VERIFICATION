const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const QRCode = require("qrcode");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(express.static("public"));
app.use(cors());

/* ================= DATABASE ================= */

const db = new sqlite3.Database("database.db");

db.run(`CREATE TABLE IF NOT EXISTS medicines(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  serial TEXT UNIQUE,
  manufacturer TEXT,
  expiry TEXT
)`);

/* ============ MANUFACTURER LOGIN ============ */

const manufacturerUser = {
  username: "admin",
  password: "admin123"
};

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (
    username === manufacturerUser.username &&
    password === manufacturerUser.password
  ) {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

/* ============ ADD MEDICINE + QR ============ */

app.post("/add-medicine", async (req, res) => {
  const { name, serial, manufacturer, expiry } = req.body;

  db.run(
    `INSERT INTO medicines(name, serial, manufacturer, expiry)
     VALUES(?,?,?,?)`,
    [name, serial, manufacturer, expiry],
    async function (err) {
      if (err) {
        return res.json({ success: false, message: "Serial already exists" });
      }

      const qrData = JSON.stringify({ serial });
      const qrImage = await QRCode.toDataURL(qrData);

      res.json({ success: true, qr: qrImage });
    }
  );
});

/* ================= VERIFY ================= */

app.post("/verify", (req, res) => {
  const { serial } = req.body;

  db.get(`SELECT * FROM medicines WHERE serial=?`, [serial], (err, row) => {
    if (row) {
      res.json({ valid: true, medicine: row });
    } else {
      res.json({ valid: false });
    }
  });
});

/* ================= DASHBOARD DATA ================= */

app.get("/medicines", (req, res) => {
  db.all(`SELECT * FROM medicines`, [], (err, rows) => {
    res.json(rows);
  });
});

app.listen(3000, () =>
  console.log("✅ Server running → http://localhost:3000")
);
