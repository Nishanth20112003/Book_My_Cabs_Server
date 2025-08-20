const express = require("express");
const axios = require("axios");
const router = express.Router();

const API_KEY = "AIzaSyDnPpbmf08CgQTDLtIylxcFq2Nt8hSz-nY"; // keep in .env ideally

router.post("/formData", async (req, res) => {
  try {
    const {
      name,
      email,
      mobile,
      cabType,
      pickup,
      destination,
      numberOfPersons,
      numberOfDays,
      date,
      time,
      tripType
    } = req.body;

    // Call Google Distance Matrix API
    const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(
      pickup
    )}&destinations=${encodeURIComponent(destination)}&key=${API_KEY}`;

    const response = await axios.get(url);
    const data = response.data;

    if (
      data.rows &&
      data.rows[0] &&
      data.rows[0].elements &&
      data.rows[0].elements[0].status === "OK"
    ) {
      const distanceText = data.rows[0].elements[0].distance.text;
      const distanceValue = data.rows[0].elements[0].distance.value; // meters
      const durationText = data.rows[0].elements[0].duration.text;
      const durationValue = data.rows[0].elements[0].duration.value; // seconds

      return res.json({
        message: "Booking data received successfully",
        bookingDetails: {
          name,
          email,
          mobile,
          cabType,
          pickup,
          destination,
          numberOfPersons,
          numberOfDays,
          date,
          time,
          tripType
        },
        travelInfo: {
          distanceText,
          distanceValue,
          durationText,
          durationValue,
        },
      });
    } else {
      return res.status(400).json({
        message: "Unable to calculate distance/duration",
        details: data,
      });
    }
  } catch (err) {
    console.error("Error fetching distance from Google API:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
