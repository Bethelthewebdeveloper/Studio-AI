// =======================================
// Bethel Studio AI Authentication System
// Beginner Friendly Version
// =======================================

// Save user information
function registerUser(fullName, email, password){

    localStorage.setItem("userName", fullName);

    localStorage.setItem("userEmail", email);

    localStorage.setItem("userPassword", password);

    localStorage.setItem("isNewUser", "true");

    localStorage.setItem("onboardingCompleted", "false");

}

// Login user
function loginUser(email, password){

    const savedEmail =
    localStorage.getItem("userEmail");

    const savedPassword =
    localStorage.getItem("userPassword");

    if(email === savedEmail && password === savedPassword){

        const onboardingCompleted =
        localStorage.getItem("onboardingCompleted");

        if(onboardingCompleted === "true"){

            window.location.href = "ai-home.html";

        }else{

            window.location.href = "welcome.html";

        }

    }else{

        alert("Incorrect email or password.");

    }

}

// Logout
function logoutUser(){

    localStorage.removeItem("isNewUser");

    window.location.href = "login.html";

}

// Check if user is logged in
function checkLogin(){

    const userName =
    localStorage.getItem("userName");

    if(userName === null){

        window.location.href = "login.html";

    }

}