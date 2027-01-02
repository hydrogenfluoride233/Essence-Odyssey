ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:mekmm/stamper/"
    const Required = ["id","output","input","mold"]

    const recipes = [
        {
            output:"kubejs:iesnium_sheet",
            input:"occultism:iesnium_ingot",
            mold:"immersiveengineering:mold_plate",
            id:`${id_prefix}iesnium_sheet`,
        },
        {
            output:"minecraft:blaze_rod",
            input:"5x minecraft:blaze_powder",
            mold:"immersiveengineering:mold_rod",
            id:`${id_prefix}blaze_rod`,
        },
        {
            output:"industrialforegoing:diamond_gear",
            input:"4x minecraft:diamond",
            mold:"immersiveengineering:mold_gear",
            id:`${id_prefix}diamond_gear`,
        },
    ]

    checkRecipe(recipes,Required)

    recipes.forEach(recipe=>
        event.recipes.mekmm.stamper(
            recipe.output,
            recipe.input,
            recipe.mold
        )
        .id(recipe.id))

    //MekMM 自动读取 IE 冲压配方，只补 IE 没有的金属
    FactoryMetals.filter(metal=>!PressMetals.includes(metal)).forEach(metal=>{
        MetalForms.forEach(part=>
            event.recipes.mekmm.stamper(
                `${part.output}x eomaterials:${metal}_${part.form}`,
                `${part.input}x #c:ingots/${metal}`,
                `immersiveengineering:mold_${part.mold}`
            )
            .id(`${id_prefix}${metal}_${part.suffix}`))
    })
})
