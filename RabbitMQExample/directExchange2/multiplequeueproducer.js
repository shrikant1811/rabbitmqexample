import amqp from 'amqplib';

async function sendMail(){
    try{

        const connection=await amqp.connect("amqp://localhost");              
        const channel=await connection.createChannel();

        const exchange="direct_multiple_exchange";
        const routingKeyForSubUser="send_mail_to_sub_users";   
        const routingKeyForNormalUser="send_mail_to_normal_users";   
        const message={
            to:"aaryad@gmail.com",
            from:"shrikantd@gmail.com",
            subject:"Hello Test Email",
            body:"Hello from Direct Exchange Type"          
        }

        await channel.assertExchange(exchange,"direct", {durable:false});
        await channel.assertQueue("sub_users_mail_queue",{durable:false});   
        await channel.assertQueue("normal_users_mail_queue",{durable:false});     
        
        await channel.bindQueue("sub_users_mail_queue",exchange,routingKeyForSubUser);
        await channel.bindQueue("normal_users_mail_queue",exchange,routingKeyForNormalUser);
      

        channel.publish(exchange,routingKeyForSubUser,Buffer.from(JSON.stringify(message)));
        //channel.publish(exchange,routingKeyForNormalUser,Buffer.from(JSON.stringify(message)));


        console.log("Mail data was sent",message);

        setTimeout(()=>{
            connection.close();
        },500);

    }catch(error){
        console.log(error);
    }
}

sendMail();