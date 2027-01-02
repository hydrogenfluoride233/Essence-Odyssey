ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:mekanism/crushing/"
    const Required = ["id","output","input"]

    const recipes = [
        {
            output:"4x naturesaura:gold_powder",
            input:"naturesaura:gold_leaf",
            id:`${id_prefix}gold_powder`,
        },
    ]

    checkRecipe(recipes,Required)

    recipes.forEach(recipe=>
        event.recipes.mekanism.crushing(
            recipe.output,
            recipe.input
        )
        .id(recipe.id))

    //矿石处理：金属粉
    MetalConfig.forEach(metal=>{
        event.recipes.mekanism.crushing(
            `kubejs:dirty_dust_${metal.name}`,
            `kubejs:clump_${metal.name}`
        )
        .id(`${id_prefix}${metal.name}_dirty_dust`)

        if(FactoryMetals.includes(metal.name)) return

        event.recipes.mekanism.crushing(
            metal.dust,
            metal.ingot
        )
        .id(`${id_prefix}${metal.name}_dust`)
    })

    //充能水晶：粉碎成粉
    Crystals.forEach(crystal=>
        event.recipes.mekanism.crushing(
            `kubejs:empowered_${crystal.id}_crystal_dust`,
            `actuallyadditions:empowered_${crystal.id}_crystal`
        )
        .id(`${id_prefix}${crystal.id}`))

    //金属
    FactoryMetals.forEach(metal=>
        event.recipes.mekanism.crushing(
            `eomaterials:${metal}_dust`,
            `#c:ingots/${metal}`
        )
        .id(`${id_prefix}${metal}_dust`))

    //倍矿中间物
    OreLines.forEach(line=>{
        OreDustInputs.forEach(input=>
            event.recipes.mekanism.crushing(line.dust,line[input.form])
                .id(`${id_prefix}${line.metal}_dust_from_${input.suffix}`))

        event.recipes.mekanism.crushing(line.dirtyDust,line.clump)
            .id(`${id_prefix}${line.metal}_dirty_dust`)
    })
})
