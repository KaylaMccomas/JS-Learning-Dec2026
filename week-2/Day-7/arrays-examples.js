// Arrays

/* Definition:
What is an Array?

   An array is a data structure that can hold a fixed number of values of a single type.
   It is a collection of elements, each identified by an index or key.
   



*/
// natural #    1       2       3      4    5    6....
let colors = ["red", "blue", "green", 12, true, {}];
// index (Dev)   0,      1,      2,     3,   4,   5,.....
{

const personellInfo= [
  "Name",              // String
  "Date of Birth",     //Date (integer)
  "Serial Number",     // Integer
  "Last 4",            // Integer
  "Unit Assigned",     // String
  "Active Duty",       // True (Boolean
  "BAH"                // False (Boolean)
]

console.log (personellInfo); // Rank is not applied into the code yet!!

personellInfo.push(Rank); //This pushes Rank into the end of the array and we can call it again

console.log(personellInfo);

  // Without arrays
  let color1 = "red";
  let color2 = "blue";
  let color3 = "green";
  // This is very inefficient and would create unnecessary clutter in code

  // Arrays use index numbers for each item contained within it
  // Indexes start at 0 
  console.log(colors[0])
  console.log(colors[1])
  console.log(colors[2])

// fining the number of elements withinan array

console.log(colors.length); //outcome should be 6
console.log(colors[1].legnth); // 4
console.log(colors [1][2].legnth) // 1
}

// Loop
{
  // Reapeats code automatically
  // Instead of using:
  console.log(colors[0]); // i++ 0 + 1
  console.log(colors[1]); // 1 + 1
  console.log(colors[2]); // 2 + 1  stops if nothing is after this element.

  // We use a loop to itereate over the array
  //for loop defininition: a loop that can use an index to visit each element (1, 2, 3,...) within the array. Starting at index (0) then
  //it continues  while the inedx is less than the array legnth

  for (let i = 0; //must have let i = (a number)
    i < 3; // must have the condition (i which is the initialization must know when to stop)
     i++ // must have incriments ( ++ // -- // +-)  I will increase in value  as (i + 1) and it continues to repreat.
    ) { //(initialization; condition; increment)
    // must have the following

    console.log(i) // Demonstration of simple counting
    console.log(colors[i]) // Demonstration of simple iterating through the array
  }
}

// Increment and Decrement Operators
//  ++        1      --
// Loops
// while
// do...while
// for (general use)
// for...of (looping the iterables [arrays, strings, objects])
// for...in (loops through object keys)