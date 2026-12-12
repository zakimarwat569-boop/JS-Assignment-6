// 1. employee role access system
let role = prompt("Enter your role (admin / manager / developer / intern)");

switch (role) {
    case "admin": // full access for admin
        alert("Full system access");
        break;
    case "manager": // team management access
        alert("Team management access");
        break;
    case "developer": // access to code
        alert("Code access");
        break;
    case "intern": // restricted access
        alert("Limited access");
        break;
    default: // runs if role is wrong
        alert("Invalid input. Please try again.");
}

// 2. online payment method selection
let payment = prompt("Choose payment method (credit / debit / upi / cod)");

switch (payment) {
    case "credit": // paying with credit card
        alert("Paid via Credit Card");
        break;
    case "debit": // paying with debit card
        alert("Paid via Debit Card");
        break;
    case "upi": // paying with upi
        alert("Paid via UPI");
        break;
    case "cod": // cash on delivery selected
        alert("Cash on Delivery selected");
        break;
    default:
        alert("Invalid input. Please try again.");
}

// 3. order status checker
let status = prompt("Enter order status (placed / packed / shipped / delivered / cancelled)");

switch (status) {
    case "placed": // order received
        alert("Your order has been placed");
        break;
    case "packed": // order is ready
        alert("Your order is packed");
        break;
    case "shipped": // order is on the way
        alert("Your order has been shipped");
        break;
    case "delivered": // order reached customer
        alert("Your order is delivered");
        break;
    case "cancelled": // order was cancelled
        alert("Your order was cancelled");
        break;
    default:
        alert("Invalid input. Please try again.");
}

// 4. office working day checker
let day = prompt("Enter day name (Monday - Sunday)");

switch (day) {
    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday": // monday to friday are full working days
        alert("Working day");
        break;
    case "Saturday": // saturday is half day
        alert("Half day");
        break;
    case "Sunday": // sunday is off
        alert("Holiday");
        break;
    default:
        alert("Invalid input. Please try again.");
}
