const firstName = "Ankit";
const lastName = "Kalwar";
const city = "Lalitpur";

console.log(firstName + " " + lastName + " lives in " + city + ".");

console.log(`${firstName} ${lastName} lives in ${city}.`);

const fullName = firstName + " " + lastName;
console.log("Number of characters in full name:", fullName.length);

const doubleQuoteString = "This is a string with double quotes.";
const singleQuoteString = 'This is a string with single quotes.';
const backtickString = `This is a string with backticks.`;

console.log(typeof doubleQuoteString);
console.log(typeof singleQuoteString);
console.log(typeof backtickString);

let message = "Welcome";
message += " to";
message += " Techspire";
console.log(message);

console.log('"10" + 5 =', "10" + 5);      
console.log('"10" - 5 =', "10" - 5);      
console.log('Number("10") + 5 =', Number("10") + 5); 


const studentName = "Ankit Kalwar";
const rollNumber = "TSCKK189883"; 
const semester = "1st";
const college = "Techspire College";

console.log(`Name: ${studentName} | Roll No: ${rollNumber} | Semester: ${semester} | College: ${college}`);


const itemName = "Notebook";
const itemPrice = 150;

console.log(`You bought a ${itemName} for Rs. ${itemPrice}`);
console.log(`Price after adding Rs. 20 delivery: Rs. ${itemPrice + 20}`);

console.log("Full name in capital letters:", fullName.toUpperCase());
console.log("Full name in small letters:", fullName.toLowerCase());