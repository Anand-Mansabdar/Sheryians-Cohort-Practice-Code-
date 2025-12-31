const http = require("http");

const app = require("./src/app");
const connectDB = require("./src/db/db");
const setUpSocketServer = require("./src/socket/socket.server");

const httpServer = http.createServer(app);

setUpSocketServer(httpServer);
// Connect to the db
connectDB();

httpServer.listen(3000, () => {
  console.log(`Server running on http://localhost:3000`);
});
