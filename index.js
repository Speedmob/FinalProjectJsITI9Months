function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(';').shift();
    return null;
}

function handleLogin(e) {
    e.preventDefault();
    
    const enteredEmail = document.getElementById('loginEmail').value;
    const enteredPass = document.getElementById('loginPass').value;
    
    const usersCookie = getCookie("registeredUsers");
    
    if (usersCookie) {
        try {
            const users = JSON.parse(decodeURIComponent(usersCookie));
            
            const validUser = users.find(u => u.email === enteredEmail && u.pass === enteredPass);

            if (validUser) {
                document.cookie = "sessionCookie=" + validUser.fName + "|" + validUser.email + ";path=/";
                window.location.href = "store.html";
            } else {
                alert("Wrong email or password!");
            }
        } catch (err) {
            console.error("Cookie error:", err);
            alert("Error reading user data.");
        }
    } else {
        alert("No users registered yet. Please sign up.");
    }
}