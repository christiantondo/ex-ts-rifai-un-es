async function fetchJson(url) {
    const response = await fetch(url);
    const obj = await response.json();
    return obj;
}

async function getChefBirthday(id) {
    try {
        const recipe = await fetchJson(`https://dummyjson.com/recipes/${id}`);
        const user = await fetchJson(`https://dummyjson.com/users/${recipe.userId}`)

        console.log(`The chef id of this recipe is ${recipe.userId}`)

        return user.birthDate;

    } catch (error) {
        console.error('Error', error);
        throw error;
    }
}

(async () => {
    const chefBirthday = await getChefBirthday(1);
    console.log('The birthday of the chef is', chefBirthday);
})();
