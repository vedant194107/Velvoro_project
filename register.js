function populateCountries() {
    const countries = [
        "India"
    ];

    const countrySelect = document.getElementById("countries");
    countrySelect.innerHTML = "";

    // Add placeholder
    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.text = "Select Country";
    defaultOption.disabled = true;
    defaultOption.selected = true;
    countrySelect.appendChild(defaultOption);

    countries.forEach(country => {
        const option = document.createElement("option");
        option.value = country;
        option.text = country;
        countrySelect.appendChild(option);
    });

    countrySelect.addEventListener("change", function () {
        populateStates(this.value);
    });

    // Initialize state and city placeholders
    populateStates(null);
}


function populateStates(selectedCountry) {
     const stateSelect = document.getElementById("states");
    stateSelect.innerHTML = "";

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.text = "Select State";
    defaultOption.disabled = true;
    defaultOption.selected = true;
    stateSelect.appendChild(defaultOption);

    const countryStates = {
        
        "India": [
            "Uttar Pradesh", "Maharashtra", "Bihar", "West Bengal", "Madhya Pradesh",
            "Tamil Nadu", "Rajasthan", "Karnataka", "Gujarat", "Andhra Pradesh",
            "Odisha", "Telangana", "Kerala", "Jharkhand", "Assam",
            "Punjab", "Chhattisgarh", "Haryana", "Delhi", "Jammu and Kashmir"
        ]
    };

    if (selectedCountry && countryStates[selectedCountry]) {
        countryStates[selectedCountry].forEach(state => {
            const option = document.createElement("option");
            option.value = state;
            option.text = state;
            stateSelect.appendChild(option);
        });
    }

    stateSelect.addEventListener("change", function () {
        populateCities(this.value);
    });

    populateCities(null);
}

function populateCities(selectedState) {
   const citySelect = document.getElementById("city");
    citySelect.innerHTML = "";

    const defaultOption = document.createElement("option");
    defaultOption.value = "";
    defaultOption.text = "Select City";
    defaultOption.disabled = true;
    defaultOption.selected = true;
    citySelect.appendChild(defaultOption);

    const stateCities = {
        
        "Gujarat": [
            "Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Gandhinagar", "Junagadh", "Anand", "Nadiad",
            "Mehsana", "Navsari", "Bharuch", "Godhra", "Vapi", "Valsad", "Morbi", "Porbandar", "Amreli", "Palanpur"
        ]    
    };

     if (selectedState && stateCities[selectedState]) {
        stateCities[selectedState].forEach(city => {
            const option = document.createElement("option");
            option.value = city;
            option.text = city;
            citySelect.appendChild(option);
        });
    }
}


// Populate countries when page loads
window.onload = populateCountries;


// for password and confirmpassword check
const passwordInput = document.getElementById("password");
const cpasswordInput = document.getElementById("cpassword");
const cpasswordErr = document.getElementById("cpasswordErr");

// Toggle Password Visibility
const togglePassword = document.getElementById("togglePassword");
togglePassword.addEventListener("click", function () {
    const type = passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);
    this.classList.toggle("fa-eye-slash");
});

const toggleCPassword = document.getElementById("toggleCPassword");
toggleCPassword.addEventListener("click", function () {
    const type = cpasswordInput.getAttribute("type") === "password" ? "text" : "password";
    cpasswordInput.setAttribute("type", type);
    this.classList.toggle("fa-eye-slash");
});

// Password match validation
cpasswordInput.addEventListener("input", () => {
    if (passwordInput.value !== cpasswordInput.value) {
        cpasswordErr.textContent = "Passwords do not match.";
    } else {
        cpasswordErr.textContent = "";
    }
});


function printError(id,msq){
    document.getElementById(id).innerHTML=msq;
}

function validateRegisterForm() {
    var fname = document.registerForm.fname.value;
    var mname = document.registerForm.mname.value;
    var lname = document.registerForm.lname.value;
    var email = document.registerForm.email.value;
    var mobile = document.registerForm.mobile.value;
    var password = document.registerForm.password.value;
    var cfpassword = document.registerForm.cfpassword.value;
    var address = document.registerForm.address.value;
    var country = document.registerForm.country.value;
    var state = document.registerForm.state.value;
    var city = document.registerForm.city.value;

    var fnameErr = lnameErr = emailErr = mobileErr = passwordErr = cfpasswordErr = addressErr = countryErr = stateErr = cityErr = true;

    // First Name
    if(fname == ""){
        printError("fnameErr","Please Enter your fname here");
    }
    else{
        var regex = /^[a-zA-Z\s]+$/;
        if(regex.test(fname) === false){
            printError("fnameErr","Please enter a valid fname here");
        } else {
            printError("fnameErr","");
            fnameErr = false;
        }
    }

    // Last Name
    if(lname == ""){
        printError("lnameErr","Please Enter your lname here");
    }
    else{
        var regex = /^[a-zA-Z\s]+$/;
        if(regex.test(lname) === false){
            printError("lnameErr","Please enter a valid lname here");
        } else {
            printError("lnameErr","");
            lnameErr = false;
        }
    }

    // Email
    if(email == ""){
        printError("emailErr","Please Enter your email here");
    }
    else{
        var regex = /^\S+@\S+\.\S+$/;
        if(regex.test(email) === false){
            printError("emailErr","Please enter a valid email here");
        } else {
            printError("emailErr","");
            emailErr = false;
        }
    }

    // Mobile
    if(mobile == ""){
        printError("mobileErr","Please Enter your mobile here");
    }
    else{
        var regex = /^[1-9]\d{9}$/;
        if(regex.test(mobile) === false){
            printError("mobileErr","Please enter a valid mobile here");
        } else {
            printError("mobileErr","");
            mobileErr = false;
        }
    }

    // Password
    if(password == ""){
        printError("passwordErr","Please enter your password");
    } else {
        printError("passwordErr","");
        passwordErr = false;
    }

    // Confirm Password + Match Check
    if(cfpassword == ""){
        printError("cfpasswordErr","Please enter your confirm password");
    } else if (password !== cfpassword) {
        printError("cfpasswordErr","Passwords do not match.");
    } else {
        printError("cfpasswordErr","");
        cfpasswordErr = false;
    }

    // Address
    if(address == ""){
        printError("addressErr","Please enter your address");
    } else {
        printError("addressErr","");
        addressErr = false;
    }

    // Country
    if(country == ""){
        printError("countryErr","Please select your country");
    } else {
        printError("countryErr","");
        countryErr = false;
    }

    // State
    if(state == ""){
        printError("stateErr","Please select your state");
    } else {
        printError("stateErr","");
        stateErr = false;
    }

    // City
    if(city == ""){
        printError("cityErr","Please select your city");
    } else {
        printError("cityErr","");
        cityErr = false;
    }

    // Final Check
    if((fnameErr || lnameErr || emailErr || mobileErr || passwordErr || cfpasswordErr || addressErr || countryErr || stateErr || cityErr) === true){
        return false; //  Don't submit
    } else {
        alert("Register Successfully"); //  You can remove this if redirecting
        return true; //  Allow form to submit
    }
}

