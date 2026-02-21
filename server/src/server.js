import "dotenv/config";
import app from "./app.js";
import cors from "cors";
app.use(cors({ origin: process.env.CLIENT_URL }));


const port = process.env.PORT || 5123;

app.listen(port, () => {
  console.log(`✅ API running: http://localhost:${port}`);
});
