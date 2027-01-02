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
        if(OreLines.some(line=>line.metal === metal)) return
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

    //倍矿中间物
    OreLines.forEach(line=>{
        const pulverize = (name,output,input,time)=>{
            event.recipes.kenergyengineering.pulverizer([input],[output],time)
                .id(`${id_prefix}${line.metal}_${name}`)
        }
        pulverize("ore",`2x ${line.raw}`,line.oreTag,120)
        pulverize("raw",`2x ${line.crushed}`,line.rawTag,80)
        pulverize("raw_block",`18x ${line.crushed}`,line.blockTag,720)
        pulverize("sand",`2x ${line.sand}`,line.crushed,80)
        pulverize("ore_dust",`2x ${line.oreDust}`,line.sand,120)
        pulverize("dust_from_ore_dust",line.dust,line.oreDust,60)
    })
})
