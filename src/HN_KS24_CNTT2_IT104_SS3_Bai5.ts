let firstName: string = "thắng";
let lastName: string = "lợi";

function capitalize(word: string): string {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

if (firstName && firstName[0] && firstName[0] !== firstName[0].toUpperCase()) {
  firstName = capitalize(firstName);
}

if (lastName && lastName[0] && lastName[0] !== lastName[0].toUpperCase()) {
  lastName = capitalize(lastName);
}

let fullName: string = `${firstName} ${lastName}`;

console.log(fullName);
