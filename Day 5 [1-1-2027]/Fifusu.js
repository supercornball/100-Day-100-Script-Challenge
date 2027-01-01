let baseHp = 50;
let baseAtk = 10;
let baseDef = 3;

let sharedPool = {};

const superCB = {
	name: 'SuperCornball',
	hp: baseHp + 20,
	atk: baseAtk + 69,
	def: baseDef + 9,

	move: this.atk * this.hp / 3,

	get hive() {
		sharedPool.superCBAtk = this.atk;
		sharedPool.superCBDef = this.def;

		return sharedPool.eliteLordAtk;
	},
	passive: this.hive * -this.def
};

const eliteLord = {
	name: 'EpisodoFifusu',
	hp: baseHp + 50,
	atk: baseAtk + 96,
	def: baseDef + 10,

	move: this.atk * superCB.atk,

	get hive() {
		sharedPool.eliteLordAtk = this.atk;
		sharedPool.eliteLordDef = this.def;
	},
	passive: this.def + superCB.def
};

console.log(superCB.passive) // Result: NaN

// Lowk felt like cheating but, i would say this count because im still getting some knowledge about stuff.
