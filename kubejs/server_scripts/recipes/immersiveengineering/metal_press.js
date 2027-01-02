ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:immersiveengineering/metal_press/"
    const Required = ["id","output","input","mold","time"]

    const recipes = [
        {
            output:"kubejs:iesnium_sheet",
            input:"occultism:iesnium_ingot",
            mold:"immersiveengineering:mold_plate",
            time:2400,
            id:`${id_prefix}iesnium`,
        },
        {
            output:"industrialforegoing:diamond_gear",
            input:"4x minecraft:diamond",
            mold:"immersiveengineering:mold_gear",
            time:2400,
            id:`${id_prefix}diamond`,
        },
    ]

    checkRecipe(recipes,Required)

    recipes.forEach(recipe=>
        event.recipes.immersiveengineering.metal_press(
            toTagOutput(recipe.output),
            toIngredientWithSize(recipe.input),
            recipe.mold,
            recipe.time
        )
        .id(recipe.id))

    //金属
    PressMetals.forEach(metal=>{
        const tag = Ingredient.tagKeyOf(Ingredient.of(`#c:ingots/${metal}`))

        MetalForms.forEach(part=>
            event.recipes.immersiveengineering.metal_press(
                toTagOutput(`${part.output}x eomaterials:${metal}_${part.form}`),
                IngredientWithSizeJS.ofTag(tag,part.input),
                `immersiveengineering:mold_${part.mold}`,
                2400
            )
            .id(`${id_prefix}${metal}_${part.suffix}`))
    })
})
