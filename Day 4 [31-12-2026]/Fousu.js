const denizen = {
	name: {
		fore: 'Suppy',
		back: 'Liz',
	},
	nombre: {
		ball: 69,
		bad: 23,
	},
	ilDes() {
		console.log('Me: ' + this.name.fore + ', is also: ' + this.name.back + '. Likes the number ' + this.nombre.ball + '. Meh ' + this.nombre.bad);
	}
};

console.log(denizen.ilDes());
