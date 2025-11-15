const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("Mongo Connected"))
  .catch((err) => console.log(err));

const enquirySchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  message: String
});

const Enquiry = mongoose.model("Enquiry", enquirySchema);

app.post("/api/enquiry", async (req, res) => {
  const data = new Enquiry(req.body);
  await data.save();
  res.send({ success: true });
});

app.get("/api/enquiry", async (req, res) => {
  const data = await Enquiry.find().sort({ _id: -1 });
  res.send(data);
});

app.listen(5000, () => console.log("Backend running on 5000"));
