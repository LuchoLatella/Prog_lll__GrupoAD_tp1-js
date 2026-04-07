const { getAllCharacters, addNewCharacter, getCharacterById } = require('./api');
const { persistCharactersToFile, createNamesOnlyFile, sortAndDisplayNames } = require('./fileSystem');
const { addCharacterToEnd, addCharactersToBeginning, removeFirstCharacter } = require('./arrayOperations');

async function main() {
    // console.log("Ejecutando main");
    
    try {
        console.log('Trabajo practico 1\n');

        console.log('=== PUNTO 1: API FETCH ===');

        const allCharacters = await getAllCharacters();

        const newCharacter = {
            id: 999,
            firstName: "Test",
            lastName: "Character",
            fullName: "Test Character",
            title: "The Tester",
            family: "House Test",
            image: "test.jpg",
            imageUrl: "https://test.com/test.jpg"
        };

        await addNewCharacter(newCharacter);
        await getCharacterById(1);
        await persistCharactersToFile(allCharacters);

        console.log('\n=== PUNTO 2: MANIPULACIÓN DE ARRAYS Y ARCHIVOS ===');

        const characterToAdd = {
            id: 1000,
            firstName: "Final",
            lastName: "Character",
            fullName: "Final Character",
            title: "The Last",
            family: "House Final"
        };
        await addCharacterToEnd(characterToAdd);

        const charactersToAddBeginning = [
            {
                id: 1001,
                firstName: "First",
                lastName: "One",
                fullName: "First One",
                title: "The Beginning",
                family: "House Start"
            },
            {
                id: 1002,
                firstName: "Second",
                lastName: "One",
                fullName: "Second One",
                title: "The Next",
                family: "House Begin"
            }
        ];
        await addCharactersToBeginning(charactersToAddBeginning);

        await removeFirstCharacter();
        await createNamesOnlyFile();

        await sortAndDisplayNames();

        console.log('\nFin del programa,');

    } catch (error) {
        console.error('Error:', error.message);
    }
    // console.log("fIN MAIN");
    
}

main();