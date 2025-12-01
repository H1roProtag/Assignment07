// STEP 1 
// let movies = ["The Matrix", "Pulp Fiction", "Interstellar", "A Walk to Remember", "Willy's Wonderland"];
// console.log(movies[1]);

// STEP 2
// let movies = new Array(5);
// movies[0] = "The Matrix";
// movies[1] = "Pulp Fiction";
// movies[2] = "Interstellar";
// movies[3] = "A Walk to Remember";
// movies[4] = "Willy's Wonderland";
// console.log(movies[0]);

// STEP 3
// let movies = new Array(5);
// movies[0] = "The Matrix";
// movies[1] = "Pulp Fiction";
// movies[2] = "Interstellar";
// movies[3] = "A Walk to Remember";
// movies[4] = "Willy's Wonderland";
// console.log(movies[0]);

// movies.splice(2, 0, "Twilight");
// console.log(movies.length);

// STEP 4
// let movies = ["The Matrix", "Pulp Fiction", "Interstellar", "A Walk to Remember", "Willy's Wonderland"];
// delete movies[0];
// console.log(movies);

// //STEP 5
// let movies = ["The Matrix", "Pulp Fiction", "Interstellar", "A Walk to Remember", "Willy's Wonderland", "Twilight", "Shutter Island"];
// for (let index in movies) {
//     console.log(movies[index]);

// //STEP 6
// let movies = ["The Matrix", "Pulp Fiction", "Interstellar", "A Walk to Remember", "Willy's Wonderland", "Twilight", "Shutter Island"];
// for (let index in movies) {
//     console.log(movies[index]);

// for (let movie of movies) {
//     console.log(movie);
// }

// STEP 7
// let movies = ["The Matrix", "Pulp Fiction", "Interstellar", "A Walk to Remember", "Willy's Wonderland", "Twilight", "Shutter Island"];
// for (let index in movies) {
//     console.log(movies[index]);

// for (let movie of movies.sort()) {
//     console.log(movie);
// }

// STEP 8
// let movies = ["The Matrix", "Pulp Fiction", "Interstellar", "A Walk to Remember", "Willy's Wonderland", "Twilight", "Shutter Island"];
// let leastFavMovies = ["Gravity", "The Bad Batch", "Mine"];

// console.log("Movies I like:\n\n");
// for (let movie of movies) {
//     console.log(movie);
// }
// console.log("\nMovies I regret watching:\n\n");
// for (let movie of leastFavMovies) {
//     console.log(movie);
// }


// STEP 9
// let movies = ["The Matrix", "Pulp Fiction", "Interstellar", "A Walk to Remember", "Willy's Wonderland", "Twilight", "Shutter Island"];
// let leastFavMovies = ["Gravity", "The Bad Batch", "Mine"];

// let allMovies = moviesFav.concat(leastFavMovies);
// allMovies.sort().reverse();
// console.log(allMovies);

// STEP 10
// let movies = ["The Matrix", "Pulp Fiction", "Interstellar", "A Walk to Remember", "Willy's Wonderland", "Twilight", "Shutter Island"];
// let leastFavMovies = ["Gravity", "The Bad Batch", "Mine"];

// let allMovies = moviesFav.concat(leastFavMovies);
// allMovies.sort().reverse();
// console.log(allMovies.pop());

// STEP 11
// let movies = ["The Matrix", "Pulp Fiction", "Interstellar", "A Walk to Remember", "Willy's Wonderland", "Twilight", "Shutter Island"];
// let leastFavMovies = ["Gravity", "The Bad Batch", "Mine"];

// let allMovies = moviesFav.concat(leastFavMovies);
// allMovies.sort().reverse();
// console.log(allMovies.shift());

// STEP 12
// let movies = ["The Matrix", "Pulp Fiction", "Interstellar", "A Walk to Remember", "Willy's Wonderland", "Twilight", "Shutter Island"];
// let leastFavMovies = ["Gravity", "The Bad Batch", "Mine"];
// let goodMoviesToAdd = ["Session 9", "Star Trek II: The Wrath of Khan", "Gone with the Wind"];

// allMovies.forEach((movie, index) => {
//     if (leastFavMovies.includes(movie)) {
//         allMovies[index] = goodMoviesToAdd[0]; 
//     }
// });

// console.log(allMovies);

// //STEP 13
// let ratedMovies = [
//     ["The Matrix", 1],
//     ["Pulp Fiction", 2],
//     ["Interstellar", 3],
//     ["A Walk to Remember", 4],
//     ["Willy's Wonderland", 5]
// ];

// ratedMovies.forEach((movieArray) => {
//     let names = movieArray.filter((item) => {
//         return typeof item === 'string';
//     });
//     console.log(names[0]); 
// });

// //STEP 14
// let employees = ["Zak", "Jessica", "Mark", "Fred", "Sally"];

// let showEmployee = function(empArray) {
//     console.log("Employees:\n\n"); 
//     empArray.forEach((emp) => {
//         console.log(emp.toUpperCase());
//     });
// };

// showEmployee(employees);

// STEP 15
// function filterValues(arr) {
//     return arr.filter((item) => {
//         return item; 
//     });
// }
// console.log(filterValues([58, '', 'abcd', true, null, false, 0]));

// STEP 16
// function getRandomItem(arr) {
//     let randomIndex = Math.floor(Math.random() * arr.length);
//     return arr[randomIndex];
// }
// let numericArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// console.log(getRandomItem(numericArray));

// STEP 17
// function getLargestNumber(arr) {
//     return Math.max(...arr); 
// }
// let numList = [10, 50, 5, 99, 23];
// console.log(getLargestNumber(numList));
