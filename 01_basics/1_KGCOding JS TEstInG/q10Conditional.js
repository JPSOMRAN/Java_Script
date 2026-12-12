const orderTotal = 1200;

if (orderTotal >= 1000) {
  console.log(`As you ordered items costs ${orderTotal} which is over 1000 . So, you've unlocked FREE shipping!`);
} else if (orderTotal >= 500) {
  console.log("Shipping costs ₹50.");
} else {
  console.log("Shipping costs ₹100.");
}
const isLoggedIn = true;
const isAdmin = false;

if (isLoggedIn && isAdmin) {
  console.log("Welcome to the Admin Dashboard.");//true and false->false
}

if (isLoggedIn || isAdmin) {
  console.log("Access granted to basic member area.");//true or false->true
}

if (!isAdmin) {
  console.log("Standard user permissions.");//isAdmin false so !isAdmin=true, prints
}


const userInput = ""; // Empty input field from a form

if (!userInput) {
  console.log("Error: Name field cannot be empty!"); // This runs because "" is falsy
}