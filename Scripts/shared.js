var admins = [

    { name: "admin", email: "hos@app.com", password: "123456", type: "admin" },

    { name: "admin", email: "kemo@app.com", password: "123456", type: "admin" }

];



var customers = localStorage.getItem("customers") ? JSON.parse(localStorage.getItem("customers")) : [];

var sellers = localStorage.getItem("sellers") ? JSON.parse(localStorage.getItem("sellers")) : [];
var users = localStorage.getItem("users") ? JSON.parse(localStorage.getItem("users")) : [];
 


function signUp() {
    
    var email = document.getElementById("email").value;

    var password = document.getElementById("password").value;

    var type = document.querySelector('input[name="type"]:checked').value;



    if (type === "customer") {

        customers.push({ name: email, email: email, password: password, type: "customer" });
        users.push({ name: email, email: email, password: password, type: "customer" });
        localStorage.setItem("customers", JSON.stringify(customers));
        localStorage.setItem("users", JSON.stringify(users))

    } else if (type === "seller") {
        users.push({ name: email, email: email, password: password, type: "seller" });
        sellers.push({ name: email, email: email, password: password, type: "seller" });

        localStorage.setItem("sellers", JSON.stringify(sellers));
        localStorage.setItem("users", JSON.stringify(users))

    }

    alert("Sign Up Successfully");

    window.location.href = "../Pages/login.html";

}



function logIn(event) {

    event.preventDefault();



    var email = document.getElementById("logemail").value;

    var password = document.getElementById("logpassword").value;



    var foundCustomer = customers.find(s => s.email === email && s.password === password) || users.find(s => s.username ==email && s.password== password && s.userType=="customer");


    if (foundCustomer) {

        localStorage.setItem("loggedInUser", email);

        localStorage.setItem("loggedInUserType", "customer");

        alert("Log In Successfully");

        window.location.href = "../Pages/home.html";

        return;

    }



    var foundSeller = sellers.find(s => s.email === email && s.password === password) || users.find(s => s.username ==email && s.password== password && s.userType=="seller");

    if (foundSeller) {

        localStorage.setItem("loggedInUser", email);

        localStorage.setItem("loggedInUserType", "seller");

        alert("Log In Successfully");

        window.location.href = "../Pages/dashboard.html";

        return;

    }




    var foundAdmin = admins.find(s => s.email === email && s.password === password) || users.find(s => s.username ==email && s.password== password && s.userType=="admin");

    if (foundAdmin) {

        localStorage.setItem("loggedInUser", email);

        localStorage.setItem("loggedInUserType", "admin");

        alert("Log In Successfully");

        window.location.href = "../Pages/admin.html";

        return;

    }



    alert("Invalid Email or Password");

}



function logOut() {

    localStorage.removeItem("loggedInUser");

    localStorage.removeItem("loggedInUserType");

    alert("Log Out Successfully");

    window.location.href = "../index.html";

}



function checkLogin() {

    if (!localStorage.getItem("loggedInUser")) {

        window.location.href = "../Pages/login.html";

    }

}



function loggedIn() {

    var email = localStorage.getItem("loggedInUser");

    var welcomeMessage = document.getElementById("welcomeMessage");

    var logoutButton = document.getElementById("logoutButton");

    var loginButton = document.getElementById("loginButton");



    if (email) {

        welcomeMessage.innerText = "Welcome, " + email;

        logoutButton.style.display = "block";

        loginButton.style.display = "none";

    } else {

        welcomeMessage.innerText = "Welcome, Guest";

        logoutButton.style.display = "none";

        loginButton.style.display = "block";

    }



    logoutButton.onclick = logOut;

    loginButton.onclick = function () {

        window.location.href = "../Pages/login.html";

    };

}