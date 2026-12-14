import "dotenv/config";
import app from "./src/app.js";
import connectDb from "./src/config/db.js";

const PORT = process.env.PORT || 5000;

connectDb();

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
