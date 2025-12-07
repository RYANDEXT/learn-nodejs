// const nama = "Ryan Darmawan";
// const cetakNama = (nama) => `hi nama saya ${nama}`;
// console.log(cetakNama(nama));

// console.log("Hello World");

// const cetakNama = require("./coba");

const coba = require("./coba");

// console.log(coba);

// console.log(cetakNama("ryan"));
console.log(
    coba.cetakNama("ryan"),
    coba.PI,
    coba.mahasiswa.cetakMhs(),
    new coba.Orang()
);
