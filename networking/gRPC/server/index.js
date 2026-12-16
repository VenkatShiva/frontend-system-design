import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";

const PROTO_PATH = "./customers.proto";

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  arrays: true,
});

const customersProto = grpc.loadPackageDefinition(packageDefinition);

const server = new grpc.Server();

const customers = [
  {
    id: "sfsdf",
    name: "Shivaji",
    age: 29,
    address: "Bangalore",
  },
  {
    id: "ojobshd",
    name: "DJ",
    age: 29,
    address: "Bangalore",
  },
];

server.addService(customersProto.CustomerService.service, {
  getAll: (call, callback) => {
    console.log('---server-GET----', customers)
    callback(null, { customers });
  },
  get: (call, callback) => {
    const id = call.request.id;
    const customer = customers.find((cus) => cus.id === id);
    if (customer) {
      callback(null, customer);
    } else {
      callback({
        code: grpc.status.NOT_FOUND,
        details: "Not found",
      });
    }
  },
  insert: (call, callback) => {
    const customer = call.request;
    customer.id = crypto.randomUUID();
    customers.push(customer);
    callback(null, customer);
  },
  update: (call, callback) => {
    const update = call.request;
    const id = update.id;
    const customer = customers.find((cus) => cus.id === id);
    if (customer) {
      customer.name = update.name;
      customer.age = update.age;
      customer.address = update.address;
      callback(null, customer);
    } else {
      callback({
        code: grpc.status.NOT_FOUND,
        details: "Not found",
      });
    }
  },
  remove: (call, callback) => {
    const id = call.request.id;
    const index = customers.findIndex((cus) => cus.id === id);
    if (index > -1) {
      customers.splice(index, 1);
      callback(null, {});
    } else {
      callback({
        code: grpc.status.NOT_FOUND,
        details: "Not found",
      });
    }
  },
});

server.bindAsync(
  "127.0.0.1:30043",
  grpc.ServerCredentials.createInsecure(),
  (error, port) => {
    if (error) {
      console.error("Failed to start server:", error);
      return;
    }
    console.log(`Server running on port ${port}`);
  },
);

// server.start()
