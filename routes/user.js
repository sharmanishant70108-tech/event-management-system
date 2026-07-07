const express = require("express");
const router = express.Router();
const User = require("../models/user");
const Booking = require("../models/booking");
const { requireUser } = require("../utils/auth");
const { formatDateToDDMMYYYY } = require("../utils/date");
const { generateBookingToken } = require("../utils/token");

router.use(requireUser);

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
  const user = await User.findById(req.session.userId);
  const booking = await Booking.find({ $or: [
        { email: user.email },
        { phone: user.phone }
      ]});

  res.render("user", {
    user,
    booking,
  });
});

router.post("/", async (req, res) => {
  try {
    const { name, email, phone, EventName, type, location, date, details } =
      req.body;

    const booking = new Booking({
      name,
      phone,
      email,
      EventName,
      EventType: type,
      location,
      date: formatDateToDDMMYYYY(new Date(date)),
      details,
      token: generateBookingToken(),
    });

    await booking.save()
    .then(() => {
      res.redirect("/user");
    })
    .catch((err) => {
      console.log(err);
    });
  } catch (err) {
    console.log(err);
  }
});

module.exports = router;
