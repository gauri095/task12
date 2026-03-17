function calculateCI() {
// Predefined values
var P = 40000;   // Principal
var r = 0.1;     // Rate (10%)
var n = 1;       // Compounded yearly
var t = 3;       // Time (3 years)

// Formula
var A = P * Math.pow((1 + r / n), n * t);

// Compound Interest
var CI = A - P;

// Output
console.log("The compound interest after 3 years is: " + CI.toFixed(0));
}
