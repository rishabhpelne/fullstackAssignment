require('dotenv').config();
const mongoose = require('mongoose');
const State = require('./models/State');
const City = require('./models/City');

const data = [
  { name: 'Maharashtra', cities: ['Mumbai', 'Pune', 'Nagpur'] },
  { name: 'Karnataka', cities: ['Bengaluru', 'Mysore', 'Mangalore'] },
  { name: 'Tamil Nadu', cities: ['Chennai', 'Coimbatore', 'Madurai'] },
  { name: 'Delhi', cities: ['New Delhi'] },
  { name: 'West Bengal', cities: ['Kolkata', 'Durgapur'] }
];

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
.then(async () => {
  console.log('Connected to DB. Seeding...');
  await State.deleteMany({});
  await City.deleteMany({});
  for (const s of data) {
    const stateDoc = new State({ name: s.name });
    await stateDoc.save();
    for (const c of s.cities) {
      const cityDoc = new City({ name: c, state: stateDoc._id });
      await cityDoc.save();
    }
  }
  console.log('Seed completed');
  mongoose.disconnect();
})
.catch(err => console.error(err));
