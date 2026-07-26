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

//  TICKET BOOKING 

 function Search(event){
    event.preventDefault();
    alert("Button Clicked")
    
    const BoardingPoint = document.getElementById("from").value;
    const DropPoint = document.getElementById("to").value;
    const DOJ = document.getElementById("doj").value;
    const numofAdults = document.getElementById("adults").value;
    const numofChildren = document.getElementById("child").value;

    if (BoardingPoint != DropPoint){
        alert(`====Verify your info===\nBoarding Point: ${BoardingPoint}\nDrop Point: ${DropPoint}\nDate of Journey: ${DOJ} \nNumber of Adults: ${numofAdults} \nNumber of Childern: ${numofChildren}  ` );

        SearchTrain(BoardingPoint,DropPoint,DOJ,numofAdults,numofChildren);

    }
    else{
        const error = document.getElementById("Error")
        error.textContent = "Boarding and Drop Point Can't be Same";
        error.style.color = "red";
    }
    
}

//Search Train

function SearchTrain(BoardingPoint,DropPoint,DOJ,numofAdults,numofChildren){
    alert("Entered Search Train");
    
    const atr = [
    "Pune Junction - Mumbai Central",
    "Mumbai Central - Pune Junction"];

    const UserRoute = `${BoardingPoint} - ${DropPoint}`;
    if (atr.includes(UserRoute)) {
        alert("Train Available");

       const ava = document.getElementById("Available");

ava.textContent = "Congrats! Train Is Available.";
ava.style.color = "green";
ava.style.fontSize = "16px";
ava.style.fontWeight = "bold";
ava.style.textAlign = "center";
ava.style.marginTop = "20px";
ava.style.padding = "15px";



const table = document.getElementById("Trains");

const row = document.createElement("tr");

const trainNo = document.createElement("td");
trainNo.textContent = "12123";

const trainName = document.createElement("td");
trainName.textContent = "Deccan Queen";

const seats = document.createElement("td");
seats.textContent = "150";

row.appendChild(trainNo);
row.appendChild(trainName);
row.appendChild(seats);

table.appendChild(row);


    }
    else{
        alert("No train");
        const ava = document.getElementById("Available");
        ava.textContent = "Sorry Train Is Not Available";
        ava.style.color="Red"
        ava.style.fontSize = "16px";
        ava.style.fontWeight = "bold";
        ava.style.textAlign = "center";
        ava.style.marginTop = "20px";
        ava.style.padding = "15px";
    }
    

    

}
  

