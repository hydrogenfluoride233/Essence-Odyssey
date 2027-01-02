ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:create/pressing/"
    const Required = ["id","output","input"]

    const recipes = [
        {
            output:"kubejs:iesnium_sheet",
            input:"occultism:iesnium_ingot",
            id:`${id_prefix}iesnium_sheet`,
        },
    ]

    checkRecipe(recipes,Required)

    recipes.forEach(recipe=>
        event.recipes.create.pressing(
            recipe.output,
            recipe.input
        )
        .id(recipe.id))

    //金属
    BasicMetals.forEach(metal=>
        event.recipes.create.pressing(
            `eomaterials:${metal}_plate`,
            toCreateInput(`#c:ingots/${metal}`)
        )
        .id(`${id_prefix}${metal}_sheet`))
})
