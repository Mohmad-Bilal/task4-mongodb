const { MongoClient, ObjectId } = require("mongodb");

const url = "mongodb://localhost:27017";

const client = new MongoClient(url);

const DataBaseName = "mydb";

const main = async () => {
  try {
    await client.connect();
    console.log("we are connected to the database");

    const db = client.db(DataBaseName);

    const collection = db.collection("users");

    // await addUserOne(collection);
    // await addUserTwo(collection);
    // await addManyUsers(collection);
    // await findUsers(collection);
    // await limitUsers(collection);
    // await findOneUser(collection, "69d107fb41f82abc5b334057");
    // await countUsers(collection);
    // await updateOneUser(collection, "69d107fb41f82abc5b334058");
    // await updateManyUsers;(collection);
    // await deleteOneUser(collection, "69d107fb41f82abc5b334058");
    // await deleteManyUsers(collection);
  } catch (err) {
    console.log(err);
  }
};

main();

const addUserOne = async (users) => {
  const result = await users.insertOne({
    name: "person1",
    age: 22,
    city: "city1",
  });

  console.log("the person added with id: ", result.insertedId);
};
const addUserTwo = async (users) => {
  const result = await users.insertOne({
    name: "person2",
    age: 22,
    city: "city2",
  });

  console.log("the person added with id: ", result.insertedId);
};

const addManyUsers = async (users) => {
  const result = await users.insertMany([
    {
      name: "personM1",
      age: 25,
      city: "cityM1",
    },
    {
      name: "personM2",
      age: 30,
      city: "cityM2",
    },
    {
      name: "personM3",
      age: 31,
      city: "cityM3",
    },
    {
      name: "personM4",
      age: 33,
      city: "cityM4",
    },
    {
      name: "personM5",
      age: 34,
      city: "cityM5",
    },
    {
      name: "personM6",
      age: 27,
      city: "cityM6",
    },
    {
      name: "personM7",
      age: 27,
      city: "cityM7",
    },
    {
      name: "personM8",
      age: 27,
      city: "cityM8",
    },
    {
      name: "personM9",
      age: 27,
      city: "cityM9",
    },
    {
      name: "personM10",
      age: 27,
      city: "cityM10",
    },
  ]);

  console.log("number of people inserted: ", result.insertedCount);
};
const findUsers = async (users) => {
  const result = await users.find({ age: 27 }).toArray();
  console.log("Found users:", result);
};

const limitUsers = async (users) => {
  const result = await users.find({ age: 27 }).limit(3).toArray();

  console.log("Found users with limit:", result);
};

const findOneUser = async (users, id) => {
  const result = await users.findOne({ _id: new ObjectId(id) });
  console.log("Founded user:", result);
};

const countUsers = async (users) => {
  const count = await users.countDocuments({ age: 27 });

  console.log("Number of users with age 27:", count);
};
const updateOneUser = async (users, id) => {
  const result = await users.updateOne(
    { _id: new ObjectId(id) },
    {
      $set: { name: "updatedName" },
      $inc: { age: 100 },
    },
  );

  console.log("Number of documents matched:", result.modifiedCount);
};

const updateManyUsers = async (users) => {
  const result = await users.updateMany({}, { $inc: { age: 5 } });
  console.log("Number of documents matched:", result.modifiedCount);
};

const deleteOneUser = async (users, id) => {
  const result = await users.deleteOne({ _id: new ObjectId(id) });
  console.log("Number of documents matched:", result.deletedCount);
};

const deleteManyUsers = async (users) => {
  const result = await users.deleteMany({ age: { $gt: 30 } });
  console.log("Number of documents matched:", result.deletedCount);
};
