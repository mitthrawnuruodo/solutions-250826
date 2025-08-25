// Level 1: Basics

// 1. String Length: Write a string "Strawberry" and use .length to find out how many characters it has.
const fruit1 = "Strawberry";
console.log("1:", fruit1.length); // 10

// 2. Character Access: Create a string "Chocolate". Print the first character and the last character.
const sweet = "Chocolate";
console.log("2:", sweet[0], sweet[sweet.length - 1]); // "C" "e"

// 3. Case Conversion: Take the string "Ice Cream". Convert it to uppercase and then to lowercase.
const dessert = "Ice Cream";
console.log("3:", dessert.toUpperCase(), dessert.toLowerCase()); // "ICE CREAM" "ice cream"


// Level 2: Formatting & Manipulation

// 4. Trimming Whitespace: Make a string with spaces around it: "   Donut   ". Use .trim() to remove the spaces.
const snack = "   Donut   ";
console.log("4:", snack.trim()); // "Donut"

// 5. Padding Numbers: Create a string "8". Use .padStart() to make it "0008", as if formatting a 4-digit code.
const code = "8";
console.log("5:", code.padStart(4, "0")); // "0008"

// 6. Substring Extraction (slice): From "Blueberry", extract "Blue" using .slice().
const berry = "Blueberry";
console.log("6:", berry.slice(0, 4)); // "Blue"

// 7. Substring Extraction (substring): From "Blueberry", extract "berry" using .substring().
console.log("7:", berry.substring(4)); // "berry"

// 8. Replacing Text: Start with "I love dogs". Replace "dogs" with "cats".
const pets = "I love dogs";
console.log("8:", pets.replace("dogs", "cats")); // "I love cats"

// 9. Replacing All: Start with "ha ha ha". Replace all "ha" with "ho".
const laugh = "ha ha ha";
console.log("9:", laugh.replaceAll("ha", "ho")); // "ho ho ho"


// Level 3: Searching & Comparison

// 10. Check for Substring: Use "Pineapple pie". Test if it includes "apple".
const pie = "Pineapple pie";
console.log("10:", pie.includes("apple")); // true

// 11. Check Start and End: With "Mango juice", test if the string starts with "Mango" and ends with "ice".
const drink = "Mango juice";
console.log("11:", drink.startsWith("Mango"), drink.endsWith("ice")); // true true

// 12. Find Index: Use "Banana bread". Find the index of "bread".
const baking = "Banana bread";
console.log("12:", baking.indexOf("bread")); // 7

// 13. Find Last Occurrence: Use "lalala". Find the index of the last "la".
const sound = "lalala";
console.log("13:", sound.lastIndexOf("la")); // 4

// 14. Case-Insensitive Comparison: Write two strings: "Orange" and "orange". Compare them so they are equal ignoring case.
const s1 = "Orange";
const s2 = "orange";
console.log("14:", s1.toLowerCase() === s2.toLowerCase()); // true

// 15. Regex Search: With "My phone number is 12345", use .search() with a regex to find the position of the first digit.
const phone = "My phone number is 12345";
console.log("15:", phone.search(/\d/)); // 19 (first digit position)

// 16. Regex Match: With "cherry, chocolate, chips", use .match() with a regex to extract all words that start with "ch".
const list = "cherry, chocolate, chips";
console.log("16:", list.match(/\bch\w*/gi)); // ["cherry", "chocolate", "chips"]
