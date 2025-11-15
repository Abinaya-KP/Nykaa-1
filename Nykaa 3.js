function addToWishlist(item) {
    let wishlist = document.getElementById("wishlist");
    let li = document.createElement("li");
    li.textContent = item;
    wishlist.appendChild(li);
    alert(item + " added to your Wishlist!");
}
function loginUser() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;
    if (email === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }
    if (!email.includes("@")) {
        alert("Enter a valid email!");
        return;
    }
    alert("Login Successful!");
}
