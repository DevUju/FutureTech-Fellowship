// const http = require("http");
// const PORT = 3000;

// function logRequest(req) {
//   console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
// }

// const server = http.createServer((req, res) => {
//   logRequest(req);

//   res.setHeader("Content-Type", "application/json");

//   if (req.method === "GET" && req.url === "/") {
//     res.statusCode = 200;
//     res.end(
//       JSON.stringify({
//         message: "Welcome to my Node.js server!",
//         timestamp: new Date().toISOString(),
//       }),
//     );
//   } else if (req.method === "GET" && req.url === "/health") {
//     res.statusCode = 200;
//     res.end(JSON.stringify({ status: "ok" }));
//   } else if (req.method === "GET" && req.url === "/about") {
//     res.statusCode = 200;
//     res.end(
//       JSON.stringify({
//         name: "Agnes Obianuju Anosike",
//         track: "Backend Development",
//         bio: "I am passionate about the logic behind what the frontend guys can't see 😁.",
//       }),
//     );
//   } else {
//     res.statusCode = 404;
//     res.end(JSON.stringify({ error: "Route not found!" }));
//   }
// });

// server.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });

require("dotenv").config();
const express = require("express");
const userRoutes = require("./routes/user");

const app = express();
app.use(express.json());

app.use("/users", userRoutes);

PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
