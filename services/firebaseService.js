// services/firebaseService.js
const admin = require('firebase-admin');
const path = require('path');


// Cargar credenciales desde env/serviceAccountKey.json
const serviceAccountPath = path.join(__dirname, '..', 'env', 'serviceAccountKey.json');
const serviceAccount = require(serviceAccountPath);


if (!admin.apps.length) {
admin.initializeApp({
credential: admin.credential.cert(serviceAccount)
});
}


const db = admin.firestore();


// === HOME (colección principal) ===
async function createHouse(id, data) {
// id: string para doc id (ej: 'casa1')
return db.collection('home').doc(id).set(data);
}


async function getAllHouses() {
const snapshot = await db.collection('home').get();
return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}


async function getHouseById(id) {
const doc = await db.collection('home').doc(id).get();
if (!doc.exists) return null;
return { id: doc.id, ...doc.data() };
}


// Subcolección: beneficiaries
async function addBeneficiary(houseId, beneficiary) {
// beneficiary: { name, age, ... }
return db.collection('home').doc(houseId).collection('beneficiaries').add(beneficiary);
}


async function getBeneficiaries(houseId) {
const snap = await db.collection('home').doc(houseId).collection('beneficiaries').get();
return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}


// Subcolección: programs (ejemplo)
async function addProgram(houseId, program) {
return db.collection('home').doc(houseId).collection('programs').add(program);
}


async function getPrograms(houseId) {
const snap = await db.collection('home').doc(houseId).collection('programs').get();
return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}


module.exports = {
createHouse,
getAllHouses,
getHouseById,
addBeneficiary,
getBeneficiaries,
addProgram,
getPrograms
};