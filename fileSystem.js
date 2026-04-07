const fs = require('fs').promises;



const CHARACTERS_FILE = 'personajes.json';

const NAMES_FILE = 'personajes_nombres.json';

async function persistCharactersToFile(characters) {
    try {
        await fs.writeFile(CHARACTERS_FILE, JSON.stringify(characters, null, 2));
        console.log(`Datos guardados en archivo: ${CHARACTERS_FILE}`);
    } catch (error) {
        console.error('Error al guardar datos:', error.message);
        throw error;
    }
}



async function readCharactersFromFile() {
    try {
        const data = await fs.readFile(CHARACTERS_FILE, 'utf8');
        // console.log("dataa readCharactersFromFile", data)
        return JSON.parse(data);
    } catch (error) {
        console.error('Error al leer archivo:', error.message);
        throw error;
    }
}

async function createNamesOnlyFile() {
    try {
        const characters = await readCharactersFromFile();
        // console.log("pejotas---", characters)
        const namesOnly = characters.map(character => ({
            id: character.id,
            fullName: character.fullName
        }));
        // console.log("nombresss createNameOnlyFile", namesOnly)
        await fs.writeFile(NAMES_FILE, JSON.stringify(namesOnly, null, 2));
        console.log(`-Archivo de nombres creado: ${NAMES_FILE}`);
        return namesOnly;
    } catch (error) {
        console.error('Error al crear archivo de nombres:', error.message);
        throw error;
    }
}

async function sortAndDisplayNames() {
    try {
        const data = await fs.readFile(NAMES_FILE, 'utf8');
        const namesArray = JSON.parse(data);

        const sortedNames = namesArray.sort((a, b) => {
            return b.fullName.localeCompare(a.fullName);
        });
        // console.log("sortedNames----", sortedNames)
        console.log('Nombres ordenados de forma decreciente:----');
        sortedNames.forEach((character, index) => {
            console.log(`${index + 1}. ID: ${character.id} - Nombre: ${character.fullName}`);
        });

        return sortedNames;
    } catch (error) {
        console.error('Error al ordenar y mostrar nombres:', error.message);
        throw error;
    }
}









module.exports = {
    persistCharactersToFile,
    readCharactersFromFile,
    createNamesOnlyFile,
    sortAndDisplayNames,
    CHARACTERS_FILE,
    NAMES_FILE
};