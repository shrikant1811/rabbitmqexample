//Dependencies
import { AMQPClient } from '@cloudamqp/amqp-client'
import {} from 'dotenv/config'

async function startPublisher() {
  try {
    //Setup a connection to the RabbitMQ server
    const cloudAMQPURL = process.env.CLOUDAMQP_URL
   // const connection = new AMQPClient(cloudAMQPURL)
    const connection = new AMQPClient("amqps://student:XYR4yqc.cxh4zug6vje@rabbitmq-exam.rmq3.cloudamqp.com/mxifnklj");
    
    await connection.connect()
    const channel = await connection.channel()

    console.log("[✅] Connection over channel established")

    //Declare the exchange and queue, and create a binding between them
    /*await channel.exchangeDeclare('mxifnklj', 'direct')
    const q = await channel.queue('exam')
    await channel.queueBind('exam', 'mxifnklj', 'f22a159d-1ddb-45c1-b910-5494783c5223')

    //Publish a message to the exchange
    async function sendToQueue(routingKey,name, body) {
      const message = { email, name, body }
      const jsonMessage = JSON.stringify(message);

        //amqp-client function expects: publish(exchange, routingKey, message, options)
        await q.publish('exam', { routingKey }, jsonMessage)
        console.log("[📥] Message sent to queue", message)
    }

    //Send some messages to the queue
    sendToQueue("f22a159d-1ddb-45c1-b910-5494783c5223","John Doe", "Hi CloudAMQP, this was fun!");
    
    */


   setTimeout(() => {
      //Close the connection
      connection.close()
      console.log("[❎] Connection closed")
      process.exit(0)
    }, 500);
  } catch (error) {
    console.error(error)

    //Retry after 3 second
    setTimeout(() => {
      startPublisher()
    }, 3000)
  } 
}

//Last but not least, we have to start the publisher and catch any errors
startPublisher()