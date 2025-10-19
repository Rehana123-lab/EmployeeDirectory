const { gql } = require('graphql-tag');

const typeDefs = gql`
  type CompanyDepartment {
    id: ID!
    name: String!
    floor: Int
  }

  type Employee {
    id: ID!
    name: String!
    position: String!
    department: CompanyDepartment!
    salary: Float!
  }

  type EmployeeListItem {
    id: ID!
    name: String!
    position: String!
  }

  type Query {
    getAllEmployees: [EmployeeListItem!]!
    getEmployeeDetails(id: ID!): Employee
    getEmployeesByDepartment(department: ID!): [EmployeeListItem!]!
    getAllDepartments: [CompanyDepartment!]!
  }

  type Mutation {
    addEmployee(name: String!, position: String!, department: ID!, salary: Float!): Employee
  }
`;

module.exports = typeDefs;
