const express = require('express');
const cors = require('cors');
const messageRouter = require('./routers/v1/messages');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

// Use the router
app.use("/api/v1/messages", messageRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
