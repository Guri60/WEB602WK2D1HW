const { MongoClient } = require('mongodb');

// Create MongoClient instance
const client = new MongoClient('mongodb://127.0.0.1:27017');

// Connect to MongoDB
client.connect()

.then(() => {

    console.log('Connected Successfully');

    // Create database
    const dbo = client.db('statsdb');

 //   console.log("Database 'statsdb' created"); 

    /* Create collection
     dbo.createCollection('uscensus');
})

.then(() => {

    console.log("Collection 'uscensus' created");

    const dbo = client.db('statsdb');  */

    /* Insert given records
    const stats = [
        {
            city: 'San Juan',
            zip: '00926',
            state: 'PR',
            income: '34781',
            age: '44'
        },
        {
            city: 'Corona',
            zip: '11368',
            state: 'NY',
            income: '50797',
            age: '32'
        },
        {
            city: 'Chicago',
            zip: '60629',
            state: 'IL',
            income: '42019',
            age: '31'
        },
        {
            city: 'El Paso',
            zip: '79936',
            state: 'TX',
            income: '54692',
            age: '31'
        },
        {
            city: 'Los Angeles',
            zip: '90011',
            state: 'CA',
            income: '36954',
            age: '28'
        },
        {
            city: 'Norwalk',
            zip: '90650',
            state: 'CA',
            income: '66453',
            age: '35'
        }
    ];

    return dbo.collection('uscensus').insertMany(stats);
})

.then((result) => {

    console.log(
        '${result.insertedCount} documents inserted'
    );

    const dbo = client.db('statsdb'); */

    /* Insert additional records
    const newRecords = [
        {
            city: 'Pacoima',
            zip: '91331',
            state: 'CA',
            income: '60360',
            age: '33'
        },
        {
            city: 'Ketchikan',
            zip: '99950',
            state: 'AK',
            income: '00000',
            age: '00'
        }
    ];

    return dbo.collection('uscensus').insertMany(newRecords);
})

.then((result) => {

    console.log(
        '${result.insertedCount} additional documents inserted'
    );

    const dbo = client.db('statsdb'); */

    /* Find zip code for Corona, NY
    const query = {
        city: 'Corona',
        state: 'NY'
    };

    return dbo.collection('uscensus')
        .findOne(query);
})

.then((item) => {

    console.log('Zip code for Corona, NY:');
    console.log(item.zip);

    const dbo = client.db('statsdb'); */

    /* Find income for all California cities
    const myquery = { state: 'CA' };

    return dbo.collection('uscensus')
        .find(myquery)
        .toArray();
})

.then((items) => {

    console.log('Income for California cities:');

    items.forEach(item => {
        console.log(
            '${item.city}: ${item.income}'
        );
    });

    const dbo = client.db('statsdb'); */

    /* Update Alaska record
    const myquery = { state: 'AK' };

    const newvalues = {
        $set: {
            income: '38910',
            age: '46'
        }
    };

    return dbo.collection('uscensus')
        .updateOne(myquery, newvalues);
})

.then((result) => {

    console.log(
        '${result.modifiedCount} document updated'
    );

    const dbo = client.db('statsdb'); */

    //Sort by state ascending
    const mysort = { state: 1 };

    return dbo.collection('uscensus')
        .find()
        .sort(mysort)
        .toArray();
})

.then((items) => {

    console.log('Records sorted by state:');

    console.log(items);

    client.close(); 
})

.catch(error => {

    console.log('Failed to connect', error);

    client.close();
});