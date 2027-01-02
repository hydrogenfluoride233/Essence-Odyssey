ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:enderio/sag_milling/"
    const Required = ["output","input","id"]
    const SAGBonus = [SagMillBonus.CHANCE_ONLY,SagMillBonus.MULTIPLY_OUTPUT]

    //bonus 可选：0 只影响副产物概率，1 同时影响产量与副产物概率，不写＝NONE
    const recipes = [
        {
            output:"4x naturesaura:gold_powder",
            input:"naturesaura:gold_leaf",
            id:`${id_prefix}gold_powder`,
        },
    ]

    checkRecipe(recipes,Required)

    recipes.forEach(recipe=>{
        const bonus = recipe.bonus === undefined ? SagMillBonus.NONE : SAGBonus[recipe.bonus]

        event.recipes.enderio.sag_milling(
            recipe.output,
            recipe.input,
            2400,
            bonus
        )
        .id(recipe.id)
    })

    //矿石处理：粉碎
    MetalConfig.forEach(metal=>{
        const rawItemId = `${metal.raw_mod}:${metal.raw_item}`

        if(metal.secondary_dust){
            event.recipes.enderio.sag_milling(
                [
                    metal.dust,
                    SagMillOutput.of(metal.dust,0.8),
                    SagMillOutput.of(metal.secondary_dust,0.2),
                ],
                rawItemId
            )
            .energy(2400)
            .bonus(SagMillBonus.CHANCE_ONLY)
            .id(`kubejs:enderio/sag_milling/${metal.name}_raw`)
        }

        if(FactoryMetals.includes(metal.name)) return

        event.recipes.enderio.sag_milling(
            metal.dust,
            metal.ingot
        )
        .energy(2400)
        .bonus(SagMillBonus.NONE)
        .id(`kubejs:enderio/sag_milling/${metal.name}_ingot`)
    })

    event.recipes.enderio.sag_milling(
        [
            "eomaterials:silver_dust",
            SagMillOutput.of("eomaterials:silver_dust",0.8),
            SagMillOutput.of("eomaterials:gold_dust",0.2),
        ],
        "occultism:raw_silver"
    )
    .energy(2400)
    .bonus(SagMillBonus.CHANCE_ONLY)
    .id("kubejs:enderio/sag_milling/silver_raw")

    //充能水晶：粉碎成粉
    Crystals.forEach(crystal=>
        event.recipes.enderio.sag_milling(
            `kubejs:empowered_${crystal.id}_crystal_dust`,
            `actuallyadditions:empowered_${crystal.id}_crystal`,
            2400,
            SagMillBonus.NONE
        )
        .id(`${id_prefix}${crystal.id}`))

    //金属
    CompressorMetals.forEach(metal=>
        event.recipes.enderio.sag_milling(
            `eomaterials:${metal}_dust`,
            `#c:ingots/${metal}`,
            2400,
            SagMillBonus.NONE
        )
        .id(`${id_prefix}${metal}_ingot`))

    //倍矿中间物
    OreLines.forEach(line=>{
        OreDustInputs.forEach(input=>
            event.recipes.enderio.sag_milling(line.dust,line[input.form],2400,SagMillBonus.NONE)
                .id(`${id_prefix}${line.metal}_dust_from_${input.suffix}`))

        const output = [`2x ${line.crushed}`]
        if(line.secondary) output.push(SagMillOutput.of(line.secondary,0.05))
        event.recipes.enderio.sag_milling(output,line.rawTag,2400,SagMillBonus.CHANCE_ONLY)
            .id(`${id_prefix}${line.metal}_raw`)
    })
})
