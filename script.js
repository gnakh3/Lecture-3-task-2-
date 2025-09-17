const guests = [
    {Name: "Gigi", Age: 18, Ticket: true},
    {Name: "Dachi", Age: 19, Ticket: true},
    {Name: "Nika", Age: 21, Ticket: true},
    {Name: "Gio", Age: 20, Ticket: true},
    {Name: "Rati", Age: 24, Ticket: false},
    {Name: "Sandro", Age: 17, Ticket: true},
]

console.log("All the guests", guests);

const snackOption1 = ["Popcorn", "Coca-Cola", "Caramel"]
const snackOption2 = ["Chips", "Sprtie", "Ketchup"]

const filteredList = guests.filter(guest => guest.Age >= 18);
console.log("Guest over 18 y.o", filteredList);

const ticketCheck = filteredList.filter(guests => guests.Ticket == true)
console.log("Guests with ticket", ticketCheck);

const allowedNames = ticketCheck.map(guest => guest.Name);
console.log("Allowed friends:", allowedNames);

const amountOfFriends = ticketCheck.reduce((total, num) => total + 1, 0);
console.log("Number of allowed friends:", amountOfFriends);

// const combinedSnack = snackOption1.concat(snackOption2)
// console.log(combinedSnack);

const combinedSnacks = [...snackOption1, ...snackOption2]
console.log("List of combined snacks:",combinedSnacks);


if (amountOfFriends === 0) {
    console.log("Movie night is canceled!");
} else {
    console.log(
        `We have ${amountOfFriends} friends coming: ${allowedNames.join(", ")}. Variety of snacks: ${combinedSnacks.join(", ")}`
    );
}