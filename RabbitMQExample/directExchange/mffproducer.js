import amqp from 'amqplib';

async function sendMail(){
    try{

        const connection=await amqp.connect("amqp://localhost");              
        const channel=await connection.createChannel();

        const exchange="direct_mail_exchange";
        const routingKey="direct_send_mail_routing_key";      
        const message={
            to:"aaryad@gmail.com",
            from:"shrikantd@gmail.com",
            subject:"Hello Test Email",
            body:"Hello from Direct Exchange Type"          
        }

        await channel.assertExchange(exchange,"direct", {durable:false});
        await channel.assertQueue("direct_mail_queue",{durable:false});       
        
        await channel.bindQueue("direct_mail_queue",exchange,routingKey);
      

        channel.publish(exchange,routingKey,Buffer.from(JSON.stringify(message)));

        console.log("Mail data was sent",message);

        setTimeout(()=>{
            connection.close();
        },500);

    }catch(error){
        console.log(error);
    }
}

sendMail();