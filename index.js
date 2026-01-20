const express = require("express");
const sequelize = require("./config/database");
const { User, Cart } = require("./models/index");
const adminRoutes = require("./routes/admin");
const cartRoutes = require("./routes/cart");
const orderRoutes = require("./routes/order");


const app = express();
const PORT = 3035;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Tabelid+Testkasutaja
(async () => {
  try {
    await sequelize.authenticate();
    console.log("Andmebaas korras!");

    
    await sequelize.sync({ force: true });
    console.log("Tabelid korras");

    // Dummy kasutaja loomine
    const dummyUser = await User.create({
      name: "Test Kasutaja",
      email: "test@example.com"
    });

    //  kasutaja karu
    const dummyCart = await dummyUser.createCart();
    console.log(" kasutaja ja karu loodud:", dummyCart.toJSON());

    // Serveri käivitamine
    app.listen(PORT, () => {
      console.log(`http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Midagi on jama:", error);
  }
})();


app.get("/", (req, res) => {
  res.json({ message: "Korras, tootab" });
});

// Admin
app.use("/admin", adminRoutes);

// Karu
app.use("/cart", cartRoutes);

//order
app.use("/order", orderRoutes);

