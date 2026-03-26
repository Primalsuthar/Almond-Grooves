document.getElementById("reservation-form").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const contact = document.getElementById("contact").value;
  const time = document.getElementById("time").value;
  const date = document.getElementById("date").value;
  const message = document.getElementById("message").value;

  const formData = {
    name: name,
    email: email,
    contact: contact,
    time: time,
    date: date,
    message: message
  };

  fetch("https://formspree.io/f/mqabbgkz", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify(formData)
  })
  .then(response => {
    if (response.ok) {
      document.getElementById("reservation-form").reset();
       window.location.href = "thanks.html";
    } else {
      alert("Something went wrong. Please check your Formspree settings or form fields.");
    }
  })
  .catch(error => {
    alert("Error: " + error.message);
  });
});


