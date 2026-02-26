const players = [
    "Messi - Forward - 25 - 15",
    "Ronaldo - Forward - 30 - 10",
    "Neymar - Forward - 18 - 20",
    "De Bruyne - Midfielder - 8 - 25",
    "Kante - Midfielder - 2 - 5",
    "Van Dijk - Defender - 5 - 3",
    "Alisson - Goalkeeper - 0 - 1",
];

function reportTopPerformers(minPerformance, players) {
    const processed = players.map(p => {
        const [name, , goals, assists] = p.split(" - ");
        return { name, performance: +goals + +assists };
    }).filter(p => p.performance >= minPerformance);
    processed.forEach(p =>
        console.log(`${p.name}: ${p.performance}`)
    );
    const total = processed.reduce(
        (sum, p) => sum + p.performance,
        0
    );

    console.log(`Tổng hiệu suất: ${total}`);
    return total;
}