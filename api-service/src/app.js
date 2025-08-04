const express = require("express");
require("dotenv").config();
const app = express();
const routes = require("./routes");

app.use(express.json());
app.use("/", routes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`API server running on port ${PORT}`);
});
