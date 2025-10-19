const { ObjectId } = require("mongodb");

const resolvers = {
  Query: {
    getAllEmployees: async (_, __, { db }) => {
      const employees = await db.collection("employees").find({}).toArray();
      return employees.map((e) => ({
        id: e._id.toString(), // convert ObjectId to string
        name: e.name,
        position: e.position,
      }));
    },

    getEmployeeDetails: async (_, { id }, { db }) => {
      if (!ObjectId.isValid(id)) throw new Error("Invalid employee ID");
      const emp = await db
        .collection("employees")
        .findOne({ _id: new ObjectId(id) });
      if (!emp) throw new Error("Employee not found");
      return {
        id: emp._id.toString(),
        name: emp.name,
        position: emp.position,
        salary: emp.salary,
        department: {
          id: emp.department._id.toString(),
          name: emp.department.name,
          floor: emp.department.floor,
        },
      };
    },

    getEmployeesByDepartment: async (_, { department }, { db }) => {
      if (!ObjectId.isValid(department)) throw new Error("Invalid department ID");

      const employees = await db
        .collection("employees")
        .find({ "department._id": new ObjectId(department) })
        .toArray();

      return employees.map((e) => ({
        id: e._id.toString(),
        name: e.name,
        position: e.position,
      }));
    },

    getAllDepartments: async (_, __, { db }) => {
      const departments = await db.collection("departments").find({}).toArray();
      return departments.map((d) => ({
        id: d._id.toString(), // convert ObjectId to string
        name: d.name,
        floor: d.floor,
      }));
    },
  },

  Mutation: {
    addEmployee: async (_, { name, position, department, salary }, { db }) => {
      if (!ObjectId.isValid(department)) throw new Error("Invalid department ID");

      const dep = await db
        .collection("departments")
        .findOne({ _id: new ObjectId(department) });
      if (!dep) throw new Error("Department not found");

      const result = await db.collection("employees").insertOne({
        name,
        position,
        salary,
        department: dep,
      });

      const emp = await db.collection("employees").findOne({ _id: result.insertedId });
      return {
        id: emp._id.toString(),
        name: emp.name,
        position: emp.position,
        salary: emp.salary,
        department: {
          id: emp.department._id.toString(),
          name: emp.department.name,
          floor: emp.department.floor,
        },
      };
    },
  },
};

module.exports = resolvers;

