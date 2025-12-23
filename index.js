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
            const targetUser = users.find(u => u.email === enteredEmail);

            if (!targetUser) {
                alert("Account not found. Redirecting to sign up...");
                window.location.href = "signup.html";
            } 
            else {
                if (targetUser.pass === enteredPass) {
                    document.cookie = "sessionCookie=" + targetUser.fName + "|" + targetUser.email + ";path=/";
                    window.location.href = "store.html";
                } else {
                    alert("Wrong password!");
                }
            }

        } catch (err) {
            console.error("Cookie error:", err);
            alert("Error reading user data.");
        }
    } else {
        alert("No users registered yet. Redirecting to sign up...");
        window.location.href = "signup.html";
    }
}