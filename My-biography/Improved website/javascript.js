// JS for feedback text box validation
document.getElementById("submitBtn").addEventListener("click", function() {
    let feedback = document.getElementById("feedbackText").value;
    let msg = document.getElementById("feedbackMsg");
    
    if (feedback.trim() === "") {
        msg.style.color = "#F87171"; // red error color
        msg.textContent = "Please type something first!";
    } else {
        msg.style.color = "#4ADE80"; // green success color
        msg.textContent = "Thanks for your feedback! I got: " + feedback;
        document.getElementById("feedbackText").value = ""; // clear the box
    }
}); 