const participants = ["Aarav", "Priya", "Rohan", "Sneha", "Aditya", "Kavya"];

   

 
    function pickWinner() {
      const totalParticipants = participants.length;

      if (totalParticipants === 0) {
        document.getElementById("winner").innerText = "No participants found. Please register first!";
      } else {
        const randomIndex = Math.floor(Math.random() * totalParticipants);
        const winner = participants[randomIndex];
        document.getElementById("winner").innerText = `Congratulations! The lucky draw winner is: ${winner}`;
      }
    }