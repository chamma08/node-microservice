# Node.js Microservice Architecture

This repository demonstrates a microservice-based application built with Node.js, Express, MongoDB, and RabbitMQ. The entire system is containerized using Docker and orchestrated with Docker Compose.

## Architecture Overview

The system is composed of three main services that communicate with each other asynchronously via a message broker (RabbitMQ). This decoupled design allows services to be developed, deployed, and scaled independently.

-   **User Service**: Manages user data, including creation and retrieval. It has its own dedicated MongoDB database.
-   **Task Service**: Manages tasks associated with users. It communicates with the Notification Service by publishing events to a RabbitMQ queue whenever a new task is created.
-   **Notification Service**: A background service that listens for events from the Task Service. It consumes messages from the RabbitMQ queue and processes them (e.g., logging a notification).
-   **RabbitMQ**: Acts as the message broker, facilitating asynchronous communication between the Task Service and the Notification Service.
-   **MongoDB**: Provides the persistence layer, with separate databases for the User and Task services.



## Services

### 1. User Service
-   **Description**: Handles all user-related operations.
-   **Port**: `3000`
-   **Database**: MongoDB (`userdb`)
-   **Technology**: Node.js, Express, Mongoose

### 2. Task Service
-   **Description**: Manages task creation and retrieval. When a task is created, it publishes a `task_created` message to RabbitMQ.
-   **Port**: `3001`
-   **Database**: MongoDB (`taskdb`)
-   **Technology**: Node.js, Express, Mongoose, AMQPLib (for RabbitMQ)

### 3. Notification Service
-   **Description**: Consumes `task_created` messages from the RabbitMQ queue and logs the notification. This service demonstrates a background worker process.
-   **Port**: `3002`
-   **Technology**: Node.js, Express, AMQPLib

## Technology Stack

-   **Backend**: Node.js, Express.js
-   **Database**: MongoDB
-   **ORM**: Mongoose
-   **Messaging**: RabbitMQ
-   **Containerization**: Docker, Docker Compose

## Getting Started

### Prerequisites

-   [Docker](https://www.docker.com/get-started)
-   [Docker Compose](https://docs.docker.com/compose/install/)

### Installation & Running the Application

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/chamma08/node-microservice.git
    cd node-microservice
    ```

2.  **Build and run the services using Docker Compose:**
    ```sh
    docker-compose up --build
    ```

This command will build the Docker images for each service and start all the necessary containers.

Once the services are running, you can access them at the following addresses:
-   **User Service**: `http://localhost:3000`
-   **Task Service**: `http://localhost:3001`
-   **Notification Service**: `http://localhost:3002` (Primarily a background worker, check container logs for output)
-   **RabbitMQ Management UI**: `http://localhost:15672` (guest/guest)

## API Endpoints

### User Service (`http://localhost:3000`)

#### Create a User
-   **Endpoint**: `POST /api/user/create`
-   **Request Body**:
    ```json
    {
      "name": "John Doe",
      "email": "john.doe@example.com"
    }
    ```

#### Get All Users
-   **Endpoint**: `GET /api/user/get`

#### Get User by ID
-   **Endpoint**: `GET /api/user/get/:id`

### Task Service (`http://localhost:3001`)

#### Create a Task
-   **Endpoint**: `POST /api/tasks/create`
-   **Description**: Creates a new task and sends a notification message to the `task_created` RabbitMQ queue.
-   **Request Body**:
    ```json
    {
      "title": "Complete project setup",
      "description": "Set up the initial microservices architecture.",
      "userId": "60d0fe4f5311236168a109ca"
    }
    ```

#### Get All Tasks
-   **Endpoint**: `GET /api/tasks/get`

### Workflow Example

1.  Create a new user by sending a `POST` request to `http://localhost:3000/api/user/create`.
2.  Copy the `_id` of the newly created user from the response.
3.  Create a task for that user by sending a `POST` request to `http://localhost:3001/api/tasks/create`, using the user's `_id` in the `userId` field.
4.  Check the logs of the `notification-service` container to see the confirmation message received from RabbitMQ.
    ```sh
    docker logs notification-service -f
    ```
    You should see output similar to this:
    ```
    Notification service running on port 3002
    Notification service is listening for task_created messages
    Received message: Complete project setup
    Received message { taskId: '...', title: 'Complete project setup', userId: '...' }