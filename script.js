// alert("password generator main welcome!");
// var name = prompt("apna name likho");
// var small = "abcdefghijklmnopqrstuvwxyz";
// var capital = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
// var number = "0123456789";
// var symbol = "!@#$"
// var lenght = prompt("password ki lenght likho (5 se 12 tak)");
// if (lenght < 5 || lenght > 12) {
//     alert("Galat lenght! Default 8 set kar di");
//     lenght = 8;
// }
// var all = small + capital + number + symbol;
// var password = "";
// for (var i = 0; i < lenght; i++) {
//     var random = Math.floor(Math.random()* all.lenght);
//     var ch = all.charAt(random);
//     password = password + ch;
// }
// alert("hello + name + "\nTumhara password hai: " password);
alert("Password Generator main welcome!");

var name = prompt("Apna name likho");

var small = "abcdefghijklmnopqrstuvwxyz";
var capital = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var number = "0123456789";
var symbol = "!@#$";

var length = prompt("Password ki length likho (5 se 12 tak)");

// Length check
if (length < 5 || length > 12) {
    alert("Galat length! Default 8 set kar di");
    length = 8;
}

var all = small + capital + number + symbol;
var password = "";

// Password generate
for (var i = 0; i < length; i++) {
    var random = Math.floor(Math.random() * all.length); // ✅ length fix
    var ch = all.charAt(random);
    password = password + ch;
}

// Output
alert("Hello " + name + "\nTumhara password hai: " + password);
console.log("Generated Password:", password);