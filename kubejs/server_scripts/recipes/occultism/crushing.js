ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:occultism/crushing/"
    const Required = ["id","output","input","ignore_multiplier"]

    const parseResult = result=>{
        const {count,id} = toCounted(result)

        return RecipeResult.of(id,count)
    }

    const parseInput = ingredient=>{
        const {count,id} = toCounted(ingredient)

        if(count !== 1) throw new Error("神秘学粉碎配方不支持多个输入物品")

        return Ingredient.of(id)
    }

    const recipes = [
        {
            output:"4x naturesaura:gold_powder",
            input:"naturesaura:gold_leaf",
            ignore_multiplier:true,
            id:`${id_prefix}gold_powder`,
        },
    ]

    checkRecipe(recipes,Required)

    recipes.forEach(recipe=>{
        const builder = event.recipes.occultism.crushing(
            parseResult(recipe.output),
            parseInput(recipe.input)
        )
        .ignoreCrushingMultiplier(recipe.ignore_multiplier)

        if(recipe.min_tier !== undefined) builder.minTier(recipe.min_tier)

        builder.id(recipe.id)
    })

    //充能水晶：粉碎成粉
    Crystals.forEach(crystal=>
        event.recipes.occultism.crushing(
            parseResult(`kubejs:empowered_${crystal.id}_crystal_dust`),
            parseInput(`actuallyadditions:empowered_${crystal.id}_crystal`)
        )
        .ignoreCrushingMultiplier(true)
        .id(`${id_prefix}${crystal.id}`))

    //金属
    CompressorMetals.forEach(metal=>
        event.recipes.occultism.crushing(
            parseResult(`eomaterials:${metal}_dust`),
            parseInput(`#c:ingots/${metal}`)
        )
        .ignoreCrushingMultiplier(true)
        .id(`${id_prefix}${metal}`))

    //倍矿中间物
    OreLines.forEach(line=>{
        event.recipes.occultism.crushing(parseResult(`2x ${line.crushed}`),parseInput(line.rawTag))
            .ignoreCrushingMultiplier(true)
            .id(`${id_prefix}${line.metal}_raw`)
        OreDustInputs.forEach(input=>
            event.recipes.occultism.crushing(parseResult(line.dust),parseInput(line[input.form]))
                .ignoreCrushingMultiplier(true)
                .id(`${id_prefix}${line.metal}_dust_from_${input.suffix}`))
        event.recipes.occultism.crushing(parseResult(line.dirtyDust),parseInput(line.clump))
            .ignoreCrushingMultiplier(true)
            .id(`${id_prefix}${line.metal}_dirty_dust`)
    })
})
