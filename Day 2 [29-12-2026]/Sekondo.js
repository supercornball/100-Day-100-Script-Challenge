function randomBall(peak) { return Math.floor(Math.random() * peak); };

let amount = randomBall(12);

let shizu = '';
for (let skib = 0; skib < 10; skib++) {
	shizu += '∆ '
};

for (let ball = 4; ball < 4+amount; ball++) {
	console.log(shizu);
};
