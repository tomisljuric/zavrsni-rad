const express = require("express");
const cors = require("cors")
const session = require("express-session");
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const { auth } = require("express-openid-connect"); 
const jwt = require("jsonwebtoken");
 
const app = express();
app.use(cors())
app.use(express.json());

app.use(
  session({
    secret: "tajni-kljuc",
    resave: false, 
    saveUninitialized: false, 
    cookie: { secure: false } 
  })
);

const config = {
  authRequired: false,
  auth0Logout: true,
  secret: "SECRET_KEY",
  baseURL: "http://localhost:3000",
  clientID: "CLIENT_ID",
  issuerBaseURL: "BASE_URL"
};

app.use(auth(config));

app.get("/", (req, res) => {
    res.send("Pozdrav od Express poslužitelja!");
});

mongoose.connect("mongodb://127.0.0.1:27017/zavrsnirad");

const db = mongoose.connection;

db.on("error", (error) => {
  console.error("Greška pri spajanju:", error);
});
db.once("open", function () {
  console.log("Spojeni smo na MongoDB bazu");
});

const { Schema } = mongoose;
const korisnikShema = new Schema({
  name: { type: String, required: true },
  surname: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: String,
  role: { type: String, default: "user" }
});

const Korisnik = mongoose.model("Korisnik", korisnikShema, "Korisnici");

app.post("/registracija", async (req, res) => {
  try {
    const hashLozinka = await bcrypt.hash(req.body.password, 10);
    const noviKorisnik = new Korisnik({ ...req.body, password: hashLozinka });
    await noviKorisnik.save();
    res.status(201).send("Korisnik uspješno registriran");
  } catch (error) {
    res.status(500).send(error.message);
  }
});
app.post('/prijavasession', async (req, res) => {
  try {
    const korisnikBaza = await Korisnik.findOne({ email: req.body.email });
    if (korisnikBaza && await bcrypt.compare(req.body.password, korisnikBaza.password)) {
      req.session.korisnik = korisnikBaza;
      res.send('Prijava uspješna');
    } else {
      res.status(401).send('Neispravni podaci za prijavu');
    }
  } catch (error) {
    res.status(500).send(error.message);
  }
});
app.post('/prijavajwt', async (req, res) => {
  try {
    const korisnikBaza = await Korisnik.findOne({ email: req.body.email });
    if (korisnikBaza && await bcrypt.compare(req.body.password, korisnikBaza.password)) {
      const token = jwt.sign({ idKorisnika: korisnikBaza.email }, "tajniKljuc", { expiresIn: "1h" });
      res.json({ token });
    } else {
      res.status(401).send("Neispravni podaci za prijavu");
    }
  } catch (error) {
    res.status(500).send(error.message);
  } 
});

const provjeriToken = (req, res, next) => {
  const authZaglavlje = req.headers["authorization"];
  if (!authZaglavlje)
    return res.status(403).send("Ne postoji autorizacijsko zaglavlje");

  const token = authZaglavlje.split(" ")[1];
  if (!token) return res.status(403).send("Bearer token nije pronađen");

  try {
    const dekodiraniToken = jwt.verify(token, "tajniKljuc");
    req.korisnik = dekodiraniToken;
  } catch (err) {
    return res.status(401).send("Neispravni Token");
  }
  return next();
};

app.get('/zasticena-ruta', provjeriToken, (req, res) => {
  res.send('Odgovor iz zasticene rute')
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server sluša zahtjeve na portu ${PORT}`);
});