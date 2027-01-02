ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:mekmm/lathe/"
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
        event.recipes.mekmm.lathe(
            recipe.output,
            recipe.input
        )
        .id(recipe.id))

    //金属
    FactoryMetals.forEach(metal=>
        event.recipes.mekmm.lathe(
            `2x eomaterials:${metal}_rod`,
            `#c:ingots/${metal}`
        )
        .id(`${id_prefix}${metal}`))
})
