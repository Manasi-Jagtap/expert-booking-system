const Booking = require("../models/booking.js");

exports.createBooking = async (req, res) => {
  try {
    const booking = await Booking.create(req.body);

    // Emit real-time event
    req.io.emit("slotBooked", {
      expertId: booking.expertId,
      date: booking.date,
      timeSlot: booking.timeSlot
    });

    res.status(201).json({ message: "Booking successful" });
    // emit slot update
const io = req.app.get("io");
io.emit("slotUpdated");


  } catch (err) {
    if (err.code === 11000)
      return res.status(400).json({ message: "Slot already booked!" });

    res.status(500).json({ message: err.message });
  }
};

exports.getBookingsByEmail = async (req, res) => {
  const bookings = await Booking.find({ email: req.query.email })
    .populate("expertId");
  res.json({bookings});
};

exports.updateBookingStatus = async (req, res) => {
  const booking = await Booking.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json({booking});
};