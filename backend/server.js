const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/toyDB")
  .then(() => {
    console.log("MongoDB connected 💚");

    const Toy = mongoose.connection.db.collection("toys");

    app.get("/toys", async (req, res) => {
      try {
        const all = await Toy.find({}).toArray();

        const filtered = all.filter(doc =>
          Object.entries(req.query).every(([k,v]) =>
            !v || String(doc[k]||"").toLowerCase() === String(v).toLowerCase()
          )
        );

        res.json(filtered);
      } catch (e) {
        res.status(500).json({ error: e.message });
      }
    });

  })
  .catch(err => console.log(err));

app.listen(5000, () =>
  console.log("Server running on http://localhost:5000 🚀")
);
