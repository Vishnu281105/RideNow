const express = require("express");
const Booking = require("../models/bookings");

const router = express.Router();

// CREATE BOOKING
router.post("/create", async (req, res) => {
    try {
        const { userId, vehicleType, pickup, destination } = req.body;

        if (!userId || !vehicleType || !pickup || !destination) {
            return res.status(400).json({
                message: "Please fill all booking details"
            });
        }

        const booking = new Booking({
            userId,
            vehicleType,
            pickup,
            destination
        });

        await booking.save();

        res.status(201).json({
            message: "Booking successful!",
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: "Booking failed",
            error: error.message
        });
    }
});
// GET ALL ACTIVE BOOKINGS
router.get("/all", async (req, res) => {
    try {
        const bookings = await Booking.find({
            status: "Pending"
        }).sort({ createdAt: -1 });

        res.json(bookings);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch bookings"
        });
    }
});
// GET USER BOOKINGS
router.get("/user/:userId", async (req, res) => {
    try {
        const bookings = await Booking.find({
            userId: req.params.userId
        }).sort({ createdAt: -1 });

        res.status(200).json(bookings);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch bookings"
        });
    }
});
// CANCEL BOOKING
router.delete("/cancel/:id", async (req, res) => {
    try {
        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status: "Cancelled" },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.json({
            message: "Booking cancelled successfully",
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: "Cancellation failed",
            error: error.message
        });
    }
});
// ACCEPT OR REJECT BOOKING
router.put("/update/:id", async (req, res) => {
    try {
        const { status } = req.body;

        if (!["Accepted", "Rejected"].includes(status)) {
            return res.status(400).json({
                message: "Invalid booking status"
            });
        }

        const booking = await Booking.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );

        if (!booking) {
            return res.status(404).json({
                message: "Booking not found"
            });
        }

        res.json({
            message: "Booking status updated",
            booking
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to update booking",
            error: error.message
        });
    }
});
// GET ALL USERS FOR ADMIN
router.get("/all", async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.json(users);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch users"
        });
    }
});
// ADMIN - GET ALL BOOKINGS
router.get("/admin/all", async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate("userId", "name email")
            .sort({ createdAt: -1 });

        res.json(bookings);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch all bookings"
        });
    }
});
module.exports = router;