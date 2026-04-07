const API_BASE_URL = 'https://thronesapi.com/api/v2';


async function getAllCharacters() {
    try {
        const response = await fetch(`${API_BASE_URL}/Characters`);
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        const characters = await response.json();
        // console.log("Charactes...", characters)
        console.log('Recuperados todos los personajes:', characters.length);
        return characters;
    } catch (error) {
        console.error('Error al recuperar personajes:', error.message);
        throw error;
    }
}


async function addNewCharacter(newCharacter) {
    try {
        const response = await fetch(`${API_BASE_URL}/Characters`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newCharacter)
        });
        // console.log("Respuesta addnewcharacter", response)
        if (!response.ok) {
            console.log('La API no permite POST reales. Simulando operación...');
            console.log('Personaje agregado (simulado):', newCharacter);
            return newCharacter;
        }

        const addedCharacter = await response.json();
        console.log('Personaje agregado:', addedCharacter);
        return addedCharacter;
    } catch (error) {
        console.log('La API no permite POST reales. Simulando operación...');
        console.log('Personaje agregado (simulado):', newCharacter);
        return newCharacter;
    }
}

async function getCharacterById(id) {
    // console.log("ID getCharacterById", id)
    try {
        const response = await fetch(`${API_BASE_URL}/Characters/${id}`);
        if (!response.ok) {
            throw new Error(`Error HTTP: ${response.status}`);
        }
        const character = await response.json();
        console.log('Personaje encontrado:', character);
        return character;
    } catch (error) {
        console.error(`Error al buscar personaje con ID ${id}:`, error.message);
        throw error;
    }
}





module.exports = {
    getAllCharacters,
    addNewCharacter,
    getCharacterById
};
