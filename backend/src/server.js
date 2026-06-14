import dotenv from "dotenv";

//dotenv.config();
dotenv.config({ path: ".env", override: true });

import app from "./app.js";
import connectDB from "./config/db.js";
import "./cron/scheduledCart.cron.js";

const PORT = process.env.PORT || 5000;

// Connect DB first
connectDB();

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
// import dotenv from "dotenv";
// dotenv.config(); // ✅ MUST BE FIRST LINE

// import app from "./app.js";
// import connectDB from "./config/db.js";

// connectDB();

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//   console.log("OPENAI KEY 👉", process.env.OPENAI_API_KEY);
//   console.log(`Server running on port ${PORT}`);
// });
