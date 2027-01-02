ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:mekanism/washing/"

    //矿石处理：脏浆液洗涤
    MetalConfig.forEach(metal=>
        event.recipes.mekanism.washing(
            `1x kubejs:clean_${metal.name}`,
            "5x minecraft:water",
            `1x kubejs:dirty_${metal.name}`
        )
        .id(`${id_prefix}${metal.name}`))

    //倍矿中间物
    OreLines.forEach(line=>{
        event.recipes.mekanism.washing(`1x ${line.clean}`,"5x minecraft:water",`1x ${line.dirty}`)
            .id(`${id_prefix}${line.metal}_clean`)
    })
})
