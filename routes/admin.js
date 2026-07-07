const express = require("express");
const router = express.Router(); // ← invoke the Router function
const { requireAdmin } = require("../utils/auth.js");
const User = require("../models/user");
const Booking = require("../models/booking");
const { formatDateToDDMMYYYY } = require("../utils/date");
const { generateBookingToken} = require("../utils/token");

router.use(requireAdmin);

router.get("/logout", (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.log(err);
            return res.redirect("/");
        }

        res.clearCookie("connect.sid"); // Remove session cookie
        res.redirect("/login");
    });
});

router.get("/", async (req, res) => {
  const users = await User.find({role: "User"}).sort({ date: -1 });
  const upcomingBookings = await Booking.find({ status: "Upcoming" }).sort({
    date: 1,
  });
  const completedBookings = await Booking.find({ status: "Completed" }).sort({
    date: -1,
  });
  const pendingBookings = await Booking.find({ status: "Pending" }).sort({
    date: 1,
  });

  res.render("admin", {
    users,
    upcomingBookings,
    completedBookings,
    pendingBookings,
  });
});

router.post("/book", async (req, res) => {
    try {
  const { name, phone, email, EventName, EventType, location, date, details, visibility, ticket, ticketPrice, totalCost, collectedAmt } =
    req.body;

    const user = await User.findOneAndUpdate(
      { phone: phone },
      { $inc: { events: 1, due: totalCost - collectedAmt } },
      { new: true }
    );

    const newBooking = new Booking({
      token: generateBookingToken(),
      name,
      phone,
      email,
      EventName,
      EventType,
      location,
      date:  formatDateToDDMMYYYY(new Date(date)),
      details,
      visibility,
      ticket,
      ticketPrice,
      totalCost,
      collectedAmt,
      status: "Upcoming",
    });

    await newBooking.save();
    res.redirect("/admin");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error occurred while saving the booking.");
  }
});

router.post("/quick-book", async (req, res) => {
    try {
  const { name, phone, email, EventName, EventType, location, date, details, visibility, bookingTicket, ticketPrice, totalCost, collectedAmt } =
    req.body;

    const user = await User.findOneAndUpdate(
      { phone: phone },
      { $inc: { events: 1, due: totalCost - collectedAmt } },
      { new: true }
    );

    const newBooking = new Booking({
     token: generateBookingToken(),
      name,
      phone,
      email,
      EventName,
      EventType,
      location,
      date,
      details,
      visibility,
      ticket: bookingTicket,
      ticketPrice,
      totalCost,
      collectedAmt,
      status: "Upcoming",
    });

    await newBooking.save();
    res.redirect("/admin");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error occurred while saving the booking.");
  }
});

// change event date
router.post("/update-date", async (req, res) => {
  try {
    const { eventId, date } = req.body;

    if (!eventId || eventId.trim() === "") {
      return res.status(400).send("Event ID is missing. Please try again.");
    }

    await Booking.findByIdAndUpdate(eventId, { date });

    res.redirect("/admin");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error occurred while updating the event date.");
  }
});

// complete event
router.post("/complete-event", async (req, res) => {
  try {
    const { eventId, collectedAmount, VenderExpense, VenueCost, ticketSale, details } = req.body;
    const booking = await Booking.findById(eventId);

    const collectedAmt = booking.collectedAmt + collectedAmount;
    const due = booking.cost - collectedAmt;

    await User.findOneAndUpdate({phone: booking.phone}, {$inc: {due}});

    await Booking.findByIdAndUpdate(eventId, {
      $set: {
        status: "Completed",
        venderAmt: VenderExpense,
        venueAmt: VenueCost,
        ticketSale,
        details
      }
    });

    res.redirect("/admin");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error occurred while completing the event.");
  }
});

module.exports = router;


// bbb