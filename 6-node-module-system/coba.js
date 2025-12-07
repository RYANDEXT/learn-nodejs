function cetakNama(nama) {
    return `Halo, nama saya ${nama}`;
}

const PI = 3.14;

const mahasiswa = {
    nama: "Wawan",
    umur: 19,
    cetakMhs() {
        return `Halo, nama saya ${this.nama} dan saya ${this.umur} tahun`;
    },
};

class Orang {
    constructor() {
        console.log("Object orang telah dibuat");
    }
}

// module.exports.PI = PI;
// module.exports.cetakNama = cetakNama;
// module.exports.mahasiswa = mahasiswa;
// module.exports.Orang = Orang;

module.exports = {
    cetakNama,
    PI,
    mahasiswa,
    Orang,
};
