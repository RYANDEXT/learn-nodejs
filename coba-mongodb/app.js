const { MongoClient, ObjectId } = require('mongodb');

// secara local
const uri = 'mongodb://127.0.0.1:27017';
const dbName = 'dext';

const client = MongoClient(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

client.connect((error, client) => {
    if (error) {
        return console.log('Koneksi gagal!');
    }

    // pilih database
    const db = client.db(dbName);

    // Menambahkan 1 data ke collections mahasiswa
    // db.collection('mahasiswa').insertOne(
    //     {
    //         nama: 'yuki tsunoda',
    //         email: 'yukitsunoda@gmail.com',
    //     },
    //     (error, result) => {
    //         if (error) {
    //             return console.log('gagal menambahkan data');
    //         }
    //         console.log(result);
    //     }
    // );

    // menambahkan banyak data ke collection mahasiswa
    // db.collection('mahasiswa').insertMany(
    //     [
    //         { nama: 'yuki tsunoda', email: 'yukitsunoda@gmail.com' },
    //         { nama: 'lewis hamilton', email: 'lewishamilton@gmail.com' },
    //     ],
    //     (error, result) => {
    //         if (error) {
    //             console.log(error.msg);
    //         }
    //         console.log(result);
    //     }
    // );

    // menampilkan semua data yang ada di collection 'mahasiswa
    // console.log(
    //     db
    //         .collection('mahasiswa')
    //         .find()
    //         .toArray((error, result) => {
    //             console.log(result);
    //         })
    // );

    // menampilkan data berdasarkan kriteria yang ada di collection 'mahasiswa'
    // console.log(
    //     db
    //         .collection('mahasiswa')
    //         .find({ _id: new ObjectId('69352fbe3c5e9f6826ea55c5') })
    //         .toArray((error, result) => {
    //             console.log(result);
    //         })
    // );

    // update data yang ada di collection mahasiswa berdasarkan id
    // const updatePromise = db.collection('mahasiswa').updateOne(
    //     {
    //         _id: ObjectId('69352fbe3c5e9f6826ea55c5'),
    //     },
    //     {
    //         $set: {
    //             nama: 'Colapinto',
    //         },
    //     }
    // );

    // updatePromise
    //     .then((result) => {
    //         console.log(result);
    //     })
    //     .catch((error) => console.log(error));

    // mengubah data lebih dari 1, berdasarkan kriteria
    // db.collection('mahasiswa').updateMany(
    //     {
    //         $or: [{ nama: 'Budi Pekerti' }, { nama: 'yuki tsunoda' }],
    //     },
    //     {
    //         $set: {
    //             nama: 'Verstappen Max',
    //         },
    //     }
    // );

    // menghapus data
    // db.collection('mahasiswa')
    //     .deleteOne({
    //         _id: ObjectId('693527027a4b421ab3f82051'),
    //     })
    //     .then((result) => console.log(result))
    //     .catch((err) => console.log(err));

    // menghapus lebih dari 1 data
    db.collection('mahasiswa')
        .deleteMany({
            $or: [
                { email: 'yukitsunoda@gmail.com' },
                { email: 'Colapinto@gmail.com' },
            ],
        })
        .then((result) => console.log(result))
        .catch((err) => console.log(err));
});
