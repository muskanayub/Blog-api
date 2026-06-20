const express = require("express");

const app = express();

app.use(express.json());

const blogRoutes = require("./routes/blogRoutes");

app.use("/api/blogs", blogRoutes);

app.get("/", (req, res) => {
  res.send("Blog REST API Running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server Running on Port ${PORT}`);
});