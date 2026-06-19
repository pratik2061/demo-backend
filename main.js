import express from "express";
import { userRouter } from "./routes/user.route.js";
import 'dotenv/config'

//hold express on variable
const app = express();
const PORT = process.env.PORT ?? 5000
//Some Important Middleware
// app.use()
// {
//     "name":"pratik";
//     "age":22
// }
app.use(express.json());

// {
//   name: "pratik";
//   age: 22;
// }
app.use(express.urlencoded({ extended: true }));
// url -> http://localhost:300?name="pratik"&age="22"
// {
//   name: "pratik";
//   age: "22";
// }

//checkpoint
//health routes

app.use('/user',userRouter)








app.get("/health", (req, res) => {
  res.send("helo world");
});




app.listen(PORT, () => {
  console.log(`server is ruuning at ${PORT}`);
});
