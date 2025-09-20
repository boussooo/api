const express = require("express");
const router = express.Router();
const db = require("./db");


// 1. ROLE

router.post("/roles", (req, res) => {
  const { name } = req.body;
  const sql = "INSERT INTO role (name) VALUES (?)";
  db.query(sql, [name], (err, result) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    res.json({ message: " Role créé", roleId: result.insertId });
  });
});


// 2. CONTACT

router.post("/contacts", (req, res) => {
  const { mobile, email } = req.body;
  const created_at = new Date();
  const sql = "INSERT INTO contact (created_at, mobile, email) VALUES (?, ?, ?)";
  db.query(sql, [created_at, mobile, email], (err, result) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    res.json({ message: " Contact créé", contactId: result.insertId });
  });
});


// 3. PERSON

router.post("/persons", (req, res) => {
  const { first_name, last_name, id_contact } = req.body;
  const created_at = new Date();
  const sql = "INSERT INTO person (created_at, first_name, last_name, id_contact) VALUES (?, ?, ?, ?)";
  db.query(sql, [created_at, first_name, last_name, id_contact], (err, result) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    res.json({ message: " Personne créée", personId: result.insertId });
  });
});


// 4. ACCOUNT

router.post("/accounts", (req, res) => {
  const { email, mobile, password, id_person, id_role } = req.body;
  const created_at = new Date();
  const sql = "INSERT INTO account (created_at, email, mobile, password, id_person, id_role) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(sql, [created_at, email, mobile, password, id_person, id_role], (err, result) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    res.json({ message: " Compte créé", accountId: result.insertId });
  });
});


// 5. MEDIA

router.post("/media", (req, res) => {
  const { type, path, main_usage } = req.body;
  const created_at = new Date();
  const sql = "INSERT INTO media (type, path, main_usage, created_at) VALUES (?, ?, ?, ?)";
  db.query(sql, [type, path, main_usage, created_at], (err, result) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    res.json({ message: " Media créé", mediaId: result.insertId });
  });
});


// 6. ADDRESS

router.post("/addresses", (req, res) => {
  const { lng, lat, formatted_address, srcpkey } = req.body;
  const created_at = new Date();
  const sql = "INSERT INTO address (lng, lat, formatted_address, created_at, src_key) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [lng, lat, formatted_address, created_at, srcpkey], (err, result) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    res.json({ message: " Adresse créée", addressId: result.insertId });
  });
});


// 7. DRIVER

router.post("/drivers", (req, res) => {
  const { id_account, id_media, status } = req.body;
  const sql = "INSERT INTO driver (id_account, id_media, status) VALUES (?, ?, ?)";
  db.query(sql, [id_account, id_media, status], (err, result) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    res.json({ message: "Conducteur enregistré", driverId: result.insertId });
  });
});



// 8. PASSENGER

router.post("/passengers", (req, res) => {
  const { id_account, id_address } = req.body;
  const sql = "INSERT INTO passenger (id_account, id_address) VALUES (?, ?)";
  db.query(sql, [id_account, id_address], (err, result) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    res.json({ message: " Passager enregistré", passengerId: result.insertId });
  });
});



//  Créer une course
router.post("/rides", (req, res) => {
  const {
    id_driver,
    id_passenger,
    departure_address_id,
    destination_address_id,
    duration,
    distanceRide,
    estimated_price,
    vehicle_type,
    ride_privilege,
    status
  } = req.body;

  const sql = `
    INSERT INTO ride 
    (id_driver, id_passenger, departure_address_id, destination_address_id, duration, distanceRide, status, estimated_price, created_at, vehicle_type, ride_privilege) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, NOW(), ?, ?)
  `;

  db.query(sql, [
    id_driver, id_passenger, departure_address_id, destination_address_id,
    duration, distanceRide, status, estimated_price, vehicle_type, ride_privilege
  ], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: " Course créée", rideId: result.insertId });
  });
});
//updateee 
// Mettre à jour une course
router.put("/rides/:id", (req, res) => {
  const rideId = req.params.id;
  const {
    id_driver,
    id_passenger,
    departure_address_id,
    destination_address_id,
    duration,
    distanceRide,
    estimated_price,
    vehicle_type,
    ride_privilege,
    status
  } = req.body;

  const sql = `
    UPDATE ride
    SET id_driver = ?, 
        id_passenger = ?, 
        departure_address_id = ?, 
        destination_address_id = ?, 
        duration = ?, 
        distanceRide = ?, 
        estimated_price = ?, 
        vehicle_type = ?, 
        ride_privilege = ?, 
        status = ?
    WHERE id_ride = ?
  `;

  db.query(sql, [
    id_driver,
    id_passenger,
    departure_address_id,
    destination_address_id,
    duration,
    distanceRide,
    estimated_price,
    vehicle_type,
    ride_privilege,
    status,
    rideId
  ], (err, result) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Ride non trouvé" });
    res.json({ message: "Course mise à jour", rideId: rideId });
  });
});

//  Lister toutes les courses

router.get("/rides", (req, res) => {
  const sql = `
    SELECT *
    FROM ride  
  `;
  
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.sqlMessage });
    res.json(results);
  });
});

module.exports = router;
