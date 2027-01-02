ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:ars_nouveau/crush/"

    //倍矿中间物
    OreLines.forEach(line=>
        event.recipes.ars_nouveau.crush(
            line.rawTag,
            [{stack:toItemStack(`2x ${line.crushed}`),chance:1,maxRange:1}]
        ).id(`${id_prefix}raw_${line.metal}`))
})
