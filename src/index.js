require("dotenv").config();
const app = require("./infraestructura/express/app");

app.listen(3000, () => {
  console.log("API running on port 3000");
});
