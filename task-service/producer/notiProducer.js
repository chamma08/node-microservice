import amqp from 'amqplib';

let connection, channel;

const ConnectRabbitMQWithRetry = async (retries = 5, delay = 3000) => {
    while (retries) {
        try {
            connection = await amqp.connect(process.env.RABBITMQ_URL);
            channel = await connection.createChannel();
            await channel.assertQueue("task_created");
            console.log("Connected to RabbitMQ");
            return;
        } catch (error) {
            console.error("Error connecting to RabbitMQ:", error);
            retries -= 1;
            if (!retries) {
                console.error("Max retries reached. Could not connect to RabbitMQ.");
            }
            await new Promise((resolve) => setTimeout(resolve, delay));
        }
    }
}

export const getChannel = () => channel;

export default ConnectRabbitMQWithRetry;