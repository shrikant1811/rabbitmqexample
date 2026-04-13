import amqp from 'amqplib';

async function sendMessage() {

    const connection = await amqp.connect("amqp://localhost");
    const channel = await connection.createChannel();

    const exchange = "priority_exchange";
    const queue = "priority_queue";
    const routingKey = "priority_key";

    await channel.assertExchange(exchange, "direct", { durable: true });
    await channel.assertQueue(queue, {
        durable: true,
        arguments: { "x-max-priority": 10 }
    });
    await channel.bindQueue(queue, exchange, routingKey);

    const data = [
        {
            msg: "Hello low: 1",
            priority: 1
        },
        {
            msg: "Hello High: 10",
            priority: 2
        },
        {
            msg: "Hello Mid: 8",
            priority: 8
        }
    ];

    data.map((msg) => {
        channel.publish(exchange, routingKey, Buffer.from(msg.msg), { priority: msg.priority });
    });

    console.log(`All Sent message`);
    setTimeout(() => {
        connection.close();
    }, 500);
}

sendMessage().catch(console.error);