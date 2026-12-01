const express = require("express");
const app = express();
const UserRouter = require("./Routes/user");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/register-user", (req, res) => {
    console.log(req.body);

    res.status(200).json({
        message: "User registered successfully"
    });
});

app.listen(5000, () => {
    console.log("Server is running on port 5000");
});