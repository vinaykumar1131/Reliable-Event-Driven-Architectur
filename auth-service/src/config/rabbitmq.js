import amqp from 'amqplib';

let channel;

export const connectRabbitMQ = async () => {
    try {
        console.log('🔌 Connecting to RabbitMQ...');

        const conn = await amqp.connect(process.env.RABBITMQ_URL);

        channel = await conn.createChannel();

        console.log('RabbitMQ connected successfully');

        return channel;
    } catch (error) {
        console.error('RabbitMQ connection failed:', error.message);
        process.exit(1);
    }
};

export const getChannel = () => {
    if (!channel) {
        throw new Error('RabbitMQ channel not initialized');
    }
    return channel;
};