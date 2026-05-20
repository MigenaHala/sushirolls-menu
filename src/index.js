import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const sushiData = [
  {
    name: "Tuna Roll",
    ingredients: "Tuna, rice, and seaweed",
    price: "9$",
    photoName: "sushirolls/tunaroll.jpg",
    soldOut: false,
  },
  {
    name: "California Roll",
    ingredients: "Crab, avocado, cucumber, and rice",
    price: "12$",
    photoName: "sushirolls/californiaroll.jpg",
    soldOut: false,
  },
  {
    name: "Shrimp Tempura Roll",
    ingredients: "Crispy shrimp, avocado, and sauce",
    price: "15$",
    photoName: "sushirolls/shrimptempuraroll.jpg",
    soldOut: true,
  },
  {
    name: "Spicy Tuna Roll",
    ingredients: "Tuna, spicy mayo, and rice",
    price: "13$",
    photoName: "sushirolls/spicytunaroll.jpg",
    soldOut: false,
  },
  {
    name: "Dragon Roll",
    ingredients: "Eel, cucumber, avocado, and special sauce",
    price: "12$",
    photoName: "sushirolls/dragonroll.jpg",
    soldOut: false,
  },
  {
    name: "Avocado Roll",
    ingredients: "Fresh avocado, rice, and seaweed",
    price: "15$",
    photoName: "sushirolls/avocadoroll.jpg",
    soldOut: false,
  },
];

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}

function Header() {
  const style = {};
  return (
    <header className="header">
      <h1 style={style}> Fresh Japanese Sushi</h1>
    </header>
  );
}

function Menu() {
  const sushirolls = sushiData;
  const numSushi = sushirolls.length;

  return (
    <main className="menu">
      <h2>Our Menu</h2>
      <p>
        {" "}
        Authentic Japanese sushi. Fresh rolls made with premium ingredients.
        Simple, fresh, and incredibly delicious.
      </p>
      {numSushi > 0 ? (
        <ul className="sushirolls">
          {sushiData.map((sushi) => (
            <Sushi sushiObj={sushi} key={sushi.name} />
          ))}
        </ul>
      ) : (
        <p>We are still working on our menu.Please come back later.</p>
      )}
    </main>
  );
}

function Sushi({ sushiObj }) {
  return (
    <li className={`sushi ${sushiObj.soldOut ? "sold-out" : ""}`}>
      <img src={sushiObj.photoName} alt={sushiObj.name}></img>
      <div>
        <h3>{sushiObj.name}</h3>
        <p>{sushiObj.ingredients}</p>
        <span>{sushiObj.soldOut ? "SOLD-OUT" : sushiObj.price}</span>
      </div>
    </li>
  );
}

function Footer() {
  const hour = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;
  console.log(isOpen);

  return (
    <footer className="footer">
      {isOpen ? (
        <Order closeHour={closeHour} openHour={openHour} />
      ) : (
        <p>
          We are happy to welcome you between {openHour}:00 and {closeHour}:00!
        </p>
      )}
    </footer>
  );
}

function Order({ closeHour, openHour }) {
  return (
    <div className="order">
      <p>
        We are open from {openHour}:00 to {closeHour}:00.Come visit us or order
        online.
      </p>
      <button className="btn">Order</button>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
