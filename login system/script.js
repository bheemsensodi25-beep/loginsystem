function bheem() {
    const inputs = document.querySelectorAll('#aman input');
    const username = inputs[0].value;
    const email = inputs[1].value;
    const password = inputs[2].value;

    if (username === "" || email === "" || password === "") {
        alert("Please fill the all form");
        return;
    }

    console.log("Registration Successful!");
    console.log("Username:", username);
    console.log("Email:", email);
    console.log("Password:", password);
    alert("congratulations 🎉" + username + "! Your registration is done.");

    inputs.forEach(input => input.value = "");
}
