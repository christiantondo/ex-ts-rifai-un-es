// Versione TS
type Recipe = {
    id: number;
    name: string;
    userId: number;
};

type User = {
    id: number;
    firstName: string;
    lastName: string;
    birthDate: string;
};

async function fetchJson<T>(url: string): Promise<T> {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const obj: T = await response.json();
    return obj;
}

async function getChefBirthday(id: number): Promise<string> {
    try {
        const recipe = await fetchJson<Recipe>(`https://dummyjson.com/recipes/${id}`);
        const user = await fetchJson<User>(`https://dummyjson.com/users/${recipe.userId}`);

        console.log(`Chef id of this recipe is ${recipe.userId}`);

        return user.birthDate

    } catch (error) {
        console.error('Error', error);
        throw error;
    }
}

(async () => {
    const chefBirthday: string = await getChefBirthday(1);
    console.log('The birthday of the chef is', chefBirthday);
})();


// Versione JS
// async function fetchJson(url) {
//     const response = await fetch(url);
//     const obj = await response.json();
//     return obj;
// }

// async function getChefBirthday(id) {
//     try {
//         const recipe = await fetchJson(`https://dummyjson.com/recipes/${id}`);
//         const user = await fetchJson(`https://dummyjson.com/users/${recipe.userId}`)

//         console.log(`The chef id of this recipe is ${recipe.userId}`)

//         return user.birthDate;

//     } catch (error) {
//         console.error('Error', error);
//         throw error;
//     }
// }

// (async () => {
//     const chefBirthday = await getChefBirthday(1);
//     console.log('The birthday of the chef is', chefBirthday);
// })();

