ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:kenergyengineering/pulverizer/"

    CompressorMetals.forEach(metal=>
        event.recipes.kenergyengineering.pulverizer(
            [`#c:ingots/${metal}`],
            [`eomaterials:${metal}_dust`],
            100
        )
        .id(`${id_prefix}${metal}`))

    //粗矿
    PulverizerOres.forEach(group=>group.metals.forEach(metal=>{
        const dust = `eomaterials:${metal}_dust`
        event.recipes.kenergyengineering.pulverizer(
            [`#c:raw_materials/${metal}`],
            [dust,{type:"static",form:"item",key:dust,chance:0.8}],
            120
        )
        .id(`${id_prefix}${metal}_raw`)

        event.recipes.kenergyengineering.pulverizer(
            [`#c:storage_blocks/raw_${metal}`],
            [`9x ${dust}`,{type:"static",form:"item",key:dust,chance:0.4,rolls:9}],
            200
        )
        .id(`${id_prefix}${metal}_raw_block`)
    }))
})
