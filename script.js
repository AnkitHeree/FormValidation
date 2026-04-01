const form = document.getElementById("myForm");
form.addEventListener("submit", function (event) {
    
event.preventDefault();  // ye page ko reload hone re rokta hai

    let isValid = true;  // it will cheak if all enterd document is valid 

    const name = document.getElementById("name").value.trim();  // .value jo bhe vlue hogi use read krega
    const email = document.getElementById("email").value.trim(); //.trim extra space text se hta dga
    const password = document.getElementById("password").value.trim();

    const nameError = document.getElementById("nameError");  // select nameError forom HTML
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");

    nameError.innerText = "";  // small tag me jo value hogi o initialy empty hogi
    emailError.innerText = "";
    passwordError.innerText = "";

    if (name === "") {    
        nameError.innerText = "Name is Required";  //agr name khali hai to small tag me ye print kro
        isValid = false;
    }

    if (email === "") {
        emailError.innerText = " Required Email";   // same
        isValid = false
    }
    else if (!email.includes("@")) {
        emailError.innerText = "Invalid Email Please Try Again" // same
        isValid = false
    }


    if (password === "") {
        passwordError.innerText = "Password is Required";  //smme
        isValid = false;
    }
    else if (password.length < 6) {
        passwordError.innerText = "Minimum 6 Charactor Required"; //same
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted Successfully"); //same


    }

});

