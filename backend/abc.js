// ==========================================
// SAMPLE JAVASCRIPT FILE (script.js)
// ==========================================

// 1. Variables and Data Types
const greeting = "Hello, World!"; // String
let userAge = 25;                  // Number
const isLogged = true;            // Boolean

// 2. Outputting to Console
console.log(greeting); // Prints to browser tools or terminal

// 3. Functions
function calculateDiscount(price, discountRate) {
    return price * (1 - discountRate);
}

// 4. Conditional Statements (Control Flow)
if (userAge >= 18) {
    console.log("Access granted: User is an adult.");
} else {
    console.log("Access denied: User is a minor.");
}

// 5. Arrays and Loops
const shoppingList = ["Apple", "Banana", "Orange"];

console.log("Iterating through array items:");
shoppingList.forEach((item, index) => {
    console.log(`${index + 1}. ${item}`);
});

// 6. Objects
const userProfile = {
    username: "AlexDev",
    skills: ["JavaScript", "HTML", "CSS"],
    greetUser: function() {
        return `Welcome back, ${this.username}!`;
    }
};

// 7. Testing Function and Object
const finalPrice = calculateDiscount(100, 0.2); // 20% off
console.log(`Discounted Price: $${finalPrice}`); 
console.log(userProfile.greetUser());
