import amqp from 'amqplib';

async function consumeMessages() {
    try {
        const connection = await amqp.connect("amqp://localhost");
        const channel = await connection.createChannel();

        const queue = "priority_queue";

        await channel.assertQueue(queue, {
            durable: true,
            arguments: { "x-max-priority": 10 }
        });

        await channel.prefetch(1);

        console.log(`Waiting for messages in ${queue}. To exit press CTRL+C `);

        channel.consume(queue, (msg) => {
            if (msg !== null) {
                console.log(`Received: ${msg.content.toString()}`);
                channel.ack(msg);
            }
        });

    } catch (error) {
        console.error("Error consuming messages:", error);
    }
}

consumeMessages().catch(console.error);