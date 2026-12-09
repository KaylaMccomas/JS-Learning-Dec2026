// Arrays

/* Definition: 
What is an Array? 

    An array is a data structure that can hold a fixed number of values of a single type. 
    It is a collection of elements, each identified by an index or key. 
    Arrays are used to store multiple values in a single variable, making it easier to manage and manipulate data. 
    In most programming languages, arrays are zero-indexed, meaning the first element is accessed with an index of 0.
*/
/*
Why Arrays are Useful? Arrays are useful for several reasons:

    1. Efficient Storage: Arrays allow you to store multiple values of the same type in a single variable, making it easier to manage and organize data.

    2. Fast Access: Elements in an array can be accessed directly using their index, which makes retrieving specific values very fast.

    3. Simplified Manipulation: Arrays provide built-in methods for adding, removing, and modifying elements, making it easier to manipulate data.
    Memory Efficiency: Arrays use a contiguous block of memory, which can be more efficient than other data structures for certain operations.
*/

// natural #    1       2       3      4    5    6.......
let colors = ["red", "blue", "green", 12, true, {}];
//index (Dev)   0,      1,      2,     3,   4,   5,.......
{

const personnelInfo = [
  "Name",             // String
  "Date of Birth",  // Date (Integer)
  "Serial Number",  // Integer
  "Last 4",       // Integer
  "Unit Assigned", // String
  "Active-Duty",    // True
  "BAH"            // False
];

console.log (personnelInfo);  // Rank is not applied into the code yet!!

personnelInfo.push("Rank");   // This pushes Rank into the end of the array and now we can call it again.

console.log (personnelInfo);

  // Without arrays
  let color1 = "red";

  let color2 = "blue";
  
  let color3 = "green";  // console.log(colors3[1]) = r

  // This is very inefficient and would create unnecessary clutter in code

  // Arrays use index numbers for each item contained within it
  // Indexes start at 0 

  console.log(colors[0])

  console.log(colors[1])
  
  console.log(colors[2])

  console.log(colors[0][1])

  console.log(colors[1][3])
  
  console.log(colors[2][2])

// finding the number of elements within an array

console.log(colors.length); // 6
console.log(colors[1].length); // 4
console.log(colors[1][2].length); // 1

}

// Loop
{
  // Reapeats code automatically
  // Instead of using:
  console.log(colors[0]); // i++ // 0 + 1
  console.log(colors[1]); // 1 + 1
  console.log(colors[2]); // 2 + 1  // stops if nothing is after this element.

  // We use a loop to itereate over the array
  // for loop definition: A loop that can use an index to visit each element (1, 2, 3, ...) within in the array. starting at index (0), then 
  // it continues while the index is less than the array length.

  for (
    let i = 0; // must have  let i = (a number)
    i < 3;  // must have the condition  (i which is the initialization must know when to stop.)
    i++     // must have increments (++ || --)  i will increase in value as (i + 1) and it continue to repeat.
  ) { //(initialization; condition; increment)
   
    console.log(i); // Demonstration of simple counting
  };
  console.log(colors)
}

// Increment and Decrement Operators
//  ++        1      --
// Loops
// while
// do...while
// for (general use)
// for...of (looping the iterables [arrays, strings, objects])
// for...in (loops through object keys)