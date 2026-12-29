const hobbies = ["reading", "cooking", "coding", "music", "travelling"];
console.log(hobbies[0])
console.log(hobbies.length);
hobbies.push("dancing")
hobbies.pop();
hobbies[1] = "singing";
console.log(hobbies);
for (let i = 1; i <= 10; i++) {
    console.log(i);
}
for (let i = 1; i <= 12; i++)  {
    console.log("2 x " + i + " = " + (2 * i));
}
for (let hobby of hobbies) {
    console.log(hobby);
}
let count = 5;
while (count > 0) {
    console.log(count);
    count--;
}
const numbers = [10, 20, 30, 40, 50];
let sum = 0;
for (let number of numbers) {
    sum = sum + number;
}
console.log(sum);