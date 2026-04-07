const fs = require('fs').promises;
const { readCharactersFromFile, CHARACTERS_FILE } = require('./fileSystem');



async function addCharacterToEnd(newCharacter) {
    try {
        const characters = await readCharactersFromFile();
        characters.push(newCharacter);
        await fs.writeFile(CHARACTERS_FILE, JSON.stringify(characters, null, 2));
        console.log('Personaje agregado al final del archivo:', newCharacter);
    } catch (error) {
        console.error('Error al agregar personaje al final:', error.message);
        throw error;
    }
}


async function addCharactersToBeginning(newCharacters) {
    try {
        const characters = await readCharactersFromFile();
        characters.unshift(...newCharacters);
        await fs.writeFile(CHARACTERS_FILE, JSON.stringify(characters, null, 2));
        console.log('Personajes agregados al inicio:', newCharacters);
    } catch (error) {
        console.error('Error al agregar personajes al inicio:', error.message);
        throw error;
    }
}




async function removeFirstCharacter() {
    try {
        const characters = await readCharactersFromFile();
        const removedCharacter = characters.shift();
        await fs.writeFile(CHARACTERS_FILE, JSON.stringify(characters, null, 2));
        console.log('Personaje eliminado (era el primero):', removedCharacter);
        return removedCharacter;
    } catch (error) {
        console.error('Error al eliminar primer personaje:', error.message);
        throw error;
    }
}





module.exports = {
    addCharacterToEnd,
    addCharactersToBeginning,
    removeFirstCharacter
};