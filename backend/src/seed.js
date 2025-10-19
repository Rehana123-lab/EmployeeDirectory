const { connect } = require('./mongo');
const { ObjectId } = require('mongodb');

async function seed() {
  const { db, client } = await connect();

  const departments = [
    { _id: new ObjectId(), name: "Engineering", floor: 5 },
    { _id: new ObjectId(), name: "HR", floor: 2 },
    { _id: new ObjectId(), name: "Sales", floor: 3 },
  ];

  await db.collection('departments').deleteMany({});
  await db.collection('departments').insertMany(departments);

  const employees = [
    { name: "Alice", position: "Developer", salary: 50000, department: departments[0] },
    { name: "Bob", position: "Tester", salary: 40000, department: departments[0] },
    { name: "Charlie", position: "HR Manager", salary: 60000, department: departments[1] },
    { name: "David", position: "Sales Exec", salary: 45000, department: departments[2] },
    { name: "Eva", position: "Engineer", salary: 52000, department: departments[0] },
  ];

  await db.collection('employees').deleteMany({});
  await db.collection('employees').insertMany(employees);

  console.log("Database seeded successfully!");
  client.close();
}

seed();
