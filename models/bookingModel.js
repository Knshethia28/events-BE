let { MongoClient, ObjectId } = require("mongodb");

let url = process.env.MONGO_URL;

let addBooking = (obj, res) => {
    
    let client = new MongoClient(url);
    let db = client.db("booking_db");
    let collection = db.collection("bookings");

    collection.insertOne(obj)
    .then((result) => res.send(result))
    .catch((err) => console.log(err))
    .finally(() => client.close());
}

let getAllBookings = (req, res) =>{
    let client = new MongoClient(url);
    let db = client.db("booking_db");
    let collection = db.collection("bookings");

    collection.find().toArray()
    .then((result) => res.send(result))
    .catch((err) => console.log(err))
    .finally(() => client.close());
}

let updateBooking = (id, data, res) => {
    let client = new MongoClient(url);
    let db = client.db("booking_db");
    let collection = db.collection("bookings");

    collection.updateOne({ _id: new ObjectId(id)}, { $set: data})
    .then((result) => res.send(result))
    .catch((err) => console.log(err))
    .finally(() => client.close());
}

let deleteBooking = (id, res) => {
    let client = new MongoClient(url);
    let db = client.db("booking_db");
    let collection = db.collection("bookings");

    collection.deleteOne({ _id: new ObjectId(id)})
    .then((result) => res.send(result))
    .catch((err) => console.log(err))
    .finally(() => client.close());
}

module.exports = { addBooking, getAllBookings, updateBooking, deleteBooking };
