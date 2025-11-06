function printError(id, msq) {
    document.getElementById(id).innerHTML = msq;
}

function validateLoginForm() {
    var username = document.loginForm.username.value;
    var password = document.loginForm.password.value;

    var usernameErr = passwordErr = true;

    if (username == "") {
        printError("usernameErr", "Please enter your username");
    } else {
        printError("usernameErr", "");
        usernameErr = false;
    }

    if (password == "") {
        printError("passwordErr", "Please enter your password");
    } else {
        printError("passwordErr", "");
        passwordErr = false;
    }

    if((usernameErr || passwordErr)==true){
        return false;
    }
    else{
        alert("Login Successfully"); //  You can remove this if redirecting
        return true; //  Allow form to submit
    }
}