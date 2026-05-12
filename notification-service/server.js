const amqp = require("amqplib");
const fs = require("fs-extra");

async function receiveMessages() {

    const connection = await amqp.connect("amqp://rabbitmq");

    const channel = await connection.createChannel();

    const queue = "events";

    await channel.assertQueue(queue);

    console.log("Waiting for messages...");

    channel.consume(queue, async (msg) => {

        const data = JSON.parse(msg.content.toString());

        console.log("Received:", data);

        await fs.appendFile(
            "/logs/events.json",
            JSON.stringify(data) + "\n"
        );

        channel.ack(msg);

    });

}

receiveMessages();
