const players = [
    "Messi - Forward",
    "Ronaldo - Forward",
    "Neymar - Forward",
    "De Bruyne - Midfielder",
    "Kante - Midfielder",
    "Van Dijk - Defender",
    "Alisson - Goalkeeper",
];

const filterPosition = (position, players) =>
    players.filter(player => player.split(" - ")[1] === position);

console.log("Forwards:", filterPosition("Forward", players));
console.log("Midfielders:", filterPosition("Midfielder", players));