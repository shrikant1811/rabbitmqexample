import amqp from 'amqplib';

async function receiveMail(){
    try{

        const connection=await amqp.connect("amqp://localhost");
        const channel=await connection.createChannel();

        await channel.assertQueue("sub_users_mail_queue",{durable:false});

        channel.consume("sub_users_mail_queue",(message)=>{
            if(message!==null){
                console.log("Received Message For Sub User: ",JSON.parse(message.content));
                channel.ack(message);
            }
        });
    }catch(error){
        console.log(error);
    }
}

receiveMail();