document.getElementById("contactBtn").addEventListener("click", function () {
    alert("Hello, thanks for reaching out!");
    console.log("Contact button clicked");
    this.textContent = "Message Sent";
});