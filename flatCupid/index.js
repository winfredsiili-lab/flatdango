console.log("Welcome to flatCupid!");

sentMessages = []

function messageToUser(user,message){
    const sendMessage = ()=>{
       const messageData = {user:user, message:message}
       sentMessages.push(messageData);
    };
    sendMessage()
};

messageToUser("Jack","Nice shirt!")
console.log(sentMessages);