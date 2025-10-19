import amqp from "amqplib";

let connection, channel;

const Start = async (retries = 5, delay = 5000) => {
  for (let i = 0; i < retries; i++) {
    try {
      connection = await amqp.connect("amqp://rabbitmq:5672");
      channel = await connection.createChannel();

      await channel.assertQueue("task_created");
      console.log("Notification service is listening for task_created messages");
      
      channel.consume("task_created", (msg) => {
        if (msg !== null) {
          const messageContent = JSON.parse(msg.content.toString());
          console.log("Received message:", messageContent.title);
          console.log("Received message", messageContent);
          channel.ack(msg);
        }
      });
      
      return; // Successfully connected
    } catch (error) {
      console.error(`Error connecting to RabbitMQ (attempt ${i + 1}/${retries}):`, error.message);
      
      if (i < retries - 1) {
        console.log(`Retrying in ${delay / 1000} seconds...`);
        await new Promise(resolve => setTimeout(resolve, delay));
      } else {
        console.error("Failed to connect to RabbitMQ after all retries");
        throw error;
      }
    }
  }
};

export const getChannel = () => channel;

export default Start;