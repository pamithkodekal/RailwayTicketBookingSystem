function Login() {

    const Username = document.getElementById("Username").value;
    const Password = document.getElementById("pass").value;

    if (Username === "" || Password === "") {
        alert("Please enter Username and Password.");
        return;
    }

    alert("Hello " + Username);
}

function Register(event) {

    // Stop form from refreshing
    event.preventDefault();

    const Fname = document.getElementById("fullname").value;
    const Age = document.getElementById("age").value;

    const gender = document.getElementById("gender");
    const SelectedText = gender.options[gender.selectedIndex].text;

    const dob = document.getElementById("dob").value;
    const Nationality = document.getElementById("nationality").value;

    const password = document.getElementById("Password").value;
    const Repassword = document.getElementById("ReEnterPassword").value;

  
    if (gender.value === "") {
        alert("Please select your gender.");
        return;
    }

    
    if (password !== Repassword) {
        alert("❌ Password Mismatched!");
        return;
    }

    
    document.getElementById("Messagge").innerHTML = `
        
        <h2>🎉 Congratulations!</h2>
        <p>Your registration was successful.</p>
        <p><strong>Soon you'll catch your train. 🚆</strong></p>
        <p><h3><a href="/Frontend/HTML/login.html">Click here to login</a></h3></p>
    
    `;

    alert("Password Set Successfully!");


    alert(
        "===== USER REGISTERED =====" +
        "\n\nFull Name : " + Fname +
        "\nAge : " + Age +
        "\nGender : " + SelectedText +
        "\nDate of Birth : " + dob +
        "\nNationality : " + Nationality
    );
    
    document.querySelector(".RegisterPage").reset();
}