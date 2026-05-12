const express = require("express");
const amqp = require("amqplib");

const app = express();
app.use(express.json());

let events = [];

async function sendMessage(event) {

    const connection = await amqp.connect("amqp://rabbitmq");

    const channel = await connection.createChannel();

    const queue = "events";

    await channel.assertQueue(queue);

    channel.sendToQueue(
        queue,
        Buffer.from(JSON.stringify(event))
    );

    console.log("Message Sent");

}

app.post("/events", async (req, res) => {

    const event = req.body;

    events.push(event);

    await sendMessage(event);

    res.json({
        message: "Event Created",
        event
    });

});

app.get("/events", (req, res) => {
    res.json(events);
});

app.listen(3001, () => {
    console.log("Event Service Running");
});
