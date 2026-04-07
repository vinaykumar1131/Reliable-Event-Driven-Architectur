Microservices Project Setup
===========================

This repository contains a microservices-based application with auth-service and todo-service,
using MongoDB (replica set) and RabbitMQ for messaging.
Docker and Docker Compose are used for containerization.

Note: The .env file has been intentionally pushed for testing purposes. Make sure to update it before production use.

Services Overview
-----------------
- MongoDB – Database with replica set (rs0) enabled for transactions.
- RabbitMQ – Messaging broker with management UI.
- Auth Service – Handles user authentication.
- Todo Service – Handles todo items.
- Worker – Processes the outbox for event-driven architecture.

Prerequisites
-------------
- Docker & Docker Compose installed
- Node.js (for local development if needed)
- Ports required:
  - MongoDB: 27017
  - RabbitMQ: 5672 (AMQP), 15672 (Management UI)
  - Auth Service: 3000

Docker Compose Setup
Step 1: Start Containers
------------------------
docker-compose up -d
docker-compose logs -f

Step 2: Initialize MongoDB Replica Set
--------------------------------------
docker exec -it mongo mongosh

rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "mongo:27017" }
  ]
})

If you see 'already initialized', the replica set is running.
Check status:

rs.status()

Step 3: Access RabbitMQ Management UI
-------------------------------------
http://localhost:15672
Default credentials:
  Username: guest
  Password: guest

Step 4: Running Services
------------------------
- Auth Service: http://localhost:3000
- Todo Service: http://localhost:<PORT>
- Worker processes background jobs automatically.

Step 5: Stopping Services
-------------------------
docker-compose down

To remove volumes (data) as well:
docker-compose down -v

Notes
-----
- MongoDB must have the replica set initialized before running services that depend on transactions.
- If Mongo container fails or stops:
  docker ps -a
  docker start mongo
  docker exec -it mongo mongosh
  rs.status()

References
----------
- MongoDB Replica Set: https://www.mongodb.com/docs/manual/replication/
- RabbitMQ Docs: https://www.rabbitmq.com/documentation.html
- Docker Compose Docs: https://docs.docker.com/compose/
