const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
   name: String,
   phone: String,
   email: String,
   EventName: String,
   EventType: String,
   location: String,
   date: String,
   visibility: String,
   ticket: {type: String, default: "No"},
   ticketPrice: {type: Number, default: 0},
   cost: {type: Number, default: 0},
   details: String,
   due: {type: Number, default: 0},
   loss: {type: Number, default: 0},
   collectedAmt: {type: Number, default: 0},
   vendorAmt: {type: Number, default: 0},
   ticketSale: {type: Number, default: 0},
   venueAmt: {type: Number, default: 0},
   display: {type: String, default: "No"},
   status: {type: String, default: "Pending"},
   token: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bookings", bookingSchema);