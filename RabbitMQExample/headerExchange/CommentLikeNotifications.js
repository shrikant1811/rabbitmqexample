import amqp from 'amqplib';

const consumeCommentLikeNotifications = async () => {
    try {
        const connection = await amqp.connect("amqp://localhost");
        const channel = await connection.createChannel();

        const exchange = "header_exchange";
        const exchangeType = "headers";

        await channel.assertExchange(exchange, exchangeType, { durable: true });

        const q = await channel.assertQueue("", { exclusive: true });
        console.log("Waiting for new Comment/Like notifications");

        await channel.bindQueue(q.queue, exchange, "", {
            "x-match": "any",
            "notification-type": "comment",
            "content-type": "vlog"
        });

        channel.consume(q.queue, (msg) => {
            if (msg !== null) {
                const message = msg.content.toString();
                console.log("Received any matching notifications", message);
                channel.ack(msg);
            }
        });
    } catch (error) {
        console.error("Error:", error);
    }

};

consumeCommentLikeNotifications();