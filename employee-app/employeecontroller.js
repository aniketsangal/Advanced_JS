import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';
import { GraphQLError } from 'graphql';

// 1. Data (kept in memory, so it resets on restart)
let employees = [
  { id: '1', name: 'Aisha Khan', department: 'HR', salary: 45000 },
  { id: '2', name: 'Rahul Verma', department: 'IT', salary: 60000 },
];
let nextId = 3;

// 2. Schema: what a client is allowed to ask for
const typeDefs = `#graphql
  type Employee {
    id: ID!
    name: String!
    department: String!
    salary: Int!
  }
 type Query {
    employees: [Employee!]!
    employee(id: ID!): Employee
  }
    type Mutation {
    addEmployee(name: String!, department: String!, salary: Int!): Employee!
    updateEmployee(id: ID!, name: String, department: String, salary: Int): Employee
    deleteEmployee(id: ID!): Boolean!
  }
`;      
function findindex(id) {
    const index = employees.findIndex(emp => emp.id === id);
    if (index === -1) {
        throw new GraphQLError(`Employee with ID ${id} not found`, {
            return index;
        }
    const resolver = {
        query: {
            employees: () => employees, 
            employee: (_, { id }) => employees.find(emp => emp.id === id),
        },
        mutation: {
            employee: (_, args)=> {
                const employee = { id: String(nextId++), ...args };
                employees.push(employee);
                return employee;
            }
        }       
    }