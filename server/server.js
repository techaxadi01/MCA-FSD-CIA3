const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());

const Mongo_URL = "mongodb://127.0.0.1:27017/CIA3";
const PORT = 3001;

mongoose.connect(Mongo_URL);

const EventSchema = new mongoose.Schema({
  eventName: { type: String, required: true },
  eventType: {
    type: String,
    required: true,
    enum: ["Workshop", "Hackathon", "Seminar", "Competition", "Masterclass"],
  },
  resourcePerson: { type: String, required: true },
  eventDate: { type: String, required: true },
  venue: { type: String, required: true },
  maxParticipants: { type: Number, required: true, min: 0 },
  status: { type: String, required: true, enum: ["Open", "Closed"] },
});

const Event = mongoose.model("Event", EventSchema);

app.get("/api", async (req, res) => {
  const { name } = req.query;
  let query = {};
  if (name) {
    query.eventName = { $regex: name, $options: "i" };
  }
  const events = await Event.find(query);
  res.json(events);
});

app.get("/api/:id", async (req, res) => {
  const event = await Event.findById(req.params.id);
  res.json(event);
});

app.post("/api", async (req, res) => {
  const newEvent = new Event(req.body);
  await newEvent.save();
  res.json(newEvent);
});

app.put("/api/:id", async (req, res) => {
  const updated = await Event.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  res.json(updated);
});

app.delete("/api/:id", async (req, res) => {
  await Event.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
