function lightUp(field) {
    field.style.border = "1px solid blue";
    field.style.backgroundColor = "white";
}

function lightDown(field) {
    field.style.border = "1px solid #ccc";
}

function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

function validateName(field, errId) {
    const err = document.getElementById(errId);
    const regex = /^[A-Za-z]{3,}$/;
    lightDown(field);

    if (!regex.test(field.value)) {
        err.style.display = "block";
        field.style.backgroundColor = "#ffe6e6";
        return false;
    } else {
        err.style.display = "none";
        field.style.backgroundColor = "white";
        return true;
    }
}

function validateEmail(field) {
    const err = document.getElementById('emailErr');
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    lightDown(field);

    if (!regex.test(field.value)) {
        err.style.display = "block";
        field.style.backgroundColor = "#ffe6e6";
        return false;
    } else {
        err.style.display = "none";
        return true;
    }
}

function checkPass(choice) {
    const p1 = document.getElementById('pass1');
    const p2 = document.getElementById('pass2');
    const err = document.getElementById('passErr');
    const errT = document.getElementById('passTErr');
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;

    lightDown(p2);

    if (!regex.test(p1.value) || p1.value.length < 8){
        if (p1.value.length < 8) errT.innerHTML = "Password should be 8 L or longer"
        if (!regex.test(p1.value)) errT.innerHTML = "1 Capital, 1 small and 1 number required"
        errT.style.display = "block";
        p1.style.backgroundColor = "#ffe6e6";
        return false;
    } else {
        errT.style.display = "none";
        p1.style.backgroundColor = "white";
        if (p2.value === "" && choice == "p1") return true;
    }
    if (p1.value !== p2.value) {
        err.style.display = "block";
        p2.style.backgroundColor = "#ffe6e6";
        return false;
    } else {
        err.style.display = "none";
        p2.style.backgroundColor = "white";
        return true;
    }
}

function handleSignup(e) {
    e.preventDefault();

    const fName = document.getElementById('fName');
    const lName = document.getElementById('lName');
    const email = document.getElementById('uEmail');
    const pass = document.getElementById('pass1');
    
    const isFNameOk = validateName(fName, 'fNameErr');
    const isLNameOk = validateName(lName, 'lNameErr');
    const isEmailOk = validateEmail(email);
    const isPassOk = checkPass();

    if (isFNameOk && isLNameOk && isEmailOk && isPassOk) {
        
        let users = [];
        const existingCookie = getCookie("registeredUsers");
        
        if (existingCookie) {
            try {
                users = JSON.parse(decodeURIComponent(existingCookie));
            } catch(err) {
                users = [];
            }
        }

        const exists = users.some(u => u.email === email.value);
        if (exists) {
            alert("This email is already registered!");
            return;
        }

        const newUser = {
            fName: fName.value,
            lName: lName.value,
            email: email.value,
            pass: pass.value
        };
        
        users.push(newUser);

        const exp = new Date();
        exp.setTime(exp.getTime() + (7 * 24 * 60 * 60 * 1000)); 
        
        document.cookie = "registeredUsers=" + encodeURIComponent(JSON.stringify(users)) + ";expires=" + exp.toUTCString() + ";path=/";
        
        alert("Registration Successful! Redirecting to login...");
        window.location.href = "index.html";
    } else {
        alert("Please correct the errors before submitting.");
    }
}