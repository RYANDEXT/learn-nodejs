const yargs = require('yargs');
const contacts = require('./contacts');

yargs
    .command({
        command: 'add',
        describe: 'Menambahkan contact baru',
        builder: {
            nama: {
                describe: 'Nama lengkap',
                demandOption: true,
                type: 'string',
            },
            email: {
                describe: 'Email',
                demandOption: false,
                type: 'string',
            },
            noHP: {
                describe: 'Nomor Telfon',
                demandOption: true,
                type: 'string',
            },
        },
        handler(argv) {
            contacts.simpanContact(argv.nama, argv.email, argv.noHP);
        },
    })
    .demandCommand();

// Menampilkan daftar semua nama & no hp contact saja
yargs.command({
    command: 'list',
    describe: 'Menambahkan contact baru',
    handler() {
        contacts.listContact();
    },
});

// Menampilkan detail sebuah contact
yargs.command({
    command: 'detail',
    describe: 'Menampilkan detail sebuah contact berdasarkan nama',
    builder: {
        nama: {
            describe: 'Nama lengkap',
            demandOption: true,
            type: 'string',
        },
    },
    handler(argv) {
        contacts.detailContact(argv.nama);
    },
});

// Menghapus contact berdasarkan nama
yargs.command({
    command: 'delete',
    describe: 'Menghapus sebuah contact berdasarkan nama',
    builder: {
        nama: {
            describe: 'Nama lengkap',
            demandOption: true,
            type: 'string',
        },
    },
    handler(argv) {
        contacts.deleteContact(argv.nama);
    },
});

yargs.parse();
// rl.question("masukkan nama anda : ", (nama) => {
//     rl.question("masukkan no hp anda : ", (noHP) => {
//         const contact = {
//             nama,
//             noHP,
//         };
//         const file = fs.readFileSync("data/contacts.json", "utf-8");
//         const contacts = JSON.parse(file);

//         contacts.push(contact);

//         fs.writeFileSync("data/contacts.json", JSON.stringify(contacts));

//         console.log(`Terimakasih ${nama} sudah memasukkan data`);

//         rl.close();
//     });
// });
