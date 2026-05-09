const router = require("express").Router();
const ctrl = require("../controllers/bookingController.js");

router.post("/", ctrl.createBooking);
router.get("/", ctrl.getBookingsByEmail);
router.patch("/:id/status", ctrl.updateBookingStatus);

module.exports = router;