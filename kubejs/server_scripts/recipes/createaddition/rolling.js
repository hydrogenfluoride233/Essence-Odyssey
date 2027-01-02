ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:createaddition/rolling/"
    const Required = ["id","output","input"]

    const recipes = [
        {
            output:"2x immersiveengineering:stick_netherite",
            input:"minecraft:netherite_ingot",
            id:`${id_prefix}netherite`,
        },
    ]

    checkRecipe(recipes,Required)

    recipes.forEach(recipe=>
        event.custom({
            "type":"createaddition:rolling",
            "ingredients":[toIngredient(recipe.input)],
            "results":[toItemStack(recipe.output)]
        })
        .id(recipe.id))

    //金属
    BasicMetals.forEach(metal=>{
        event.custom({
            type:"createaddition:rolling",
            ingredients:[toIngredientJson(`#c:ingots/${metal}`)],
            results:[toItemStack(`2x eomaterials:${metal}_rod`)],
        })
        .id(`${id_prefix}${metal}_rod`)

        event.custom({
            type:"createaddition:rolling",
            ingredients:[toIngredientJson(`#c:plates/${metal}`)],
            results:[toItemStack(`2x eomaterials:${metal}_wire`)],
        })
        .id(`${id_prefix}${metal}_wire`)
    })
})
