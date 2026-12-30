const epic = ['a', 'i', 'u', 'e', 'o'];
let lmao = ['b', 'c', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'm', 'n', 'p', 'q', 'r', 's', 't', 'v', 'w', 'x', 'y', 'z'];
var bonker = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

const ballRoll = (tids) => tids[Math.floor(Math.random() * tids.length)];

console.log(ballRoll(epic)+ballRoll(lmao)+ballRoll(epic)+ballRoll(lmao)+ballRoll(lmao)+ballRoll(epic)+ballRoll(bonker)+ballRoll(bonker));
