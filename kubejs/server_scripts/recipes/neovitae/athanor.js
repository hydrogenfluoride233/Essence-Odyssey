ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:neovitae/athanor/"

    //倍矿中间物
    OreLines.forEach(line=>
        event.recipes.neovitae.athanor(
            [`2x ${line.oreDust}`],
            [line.sand],
            "#neovitae:athanor_tool/resonator",
            [{item:"neovitae:corrupted_tiny_dust",chance:0.5}]
        ).id(`${id_prefix}${line.metal}_ore_dust`))
})

//附属未开放 input_fluid 和 spiritus_boost
ServerEvents.generateData("after_mods",event=>{
    const path = "kubejs:recipe/neovitae/athanor/"

    OreLines.forEach(line=>{
        event.json(`${path}${line.metal}_sand.json`,{
            type:"neovitae:athanor",
            tool:{tag:"neovitae:athanor_tool/hydration"},
            inputs:[{item:line.crushed}],
            input_fluid:{ingredient:{fluid:"minecraft:water"},amount:200},
            guaranteed_outputs:[{id:line.sand,count:2}],
        })
        event.json(`${path}${line.metal}_ore_dust_boost.json`,{
            type:"neovitae:athanor",
            tool:{tag:"neovitae:athanor_tool/cutting_fluids"},
            inputs:[{item:line.sand}],
            spiritus_boost:true,
            guaranteed_outputs:[{id:line.oreDust,count:2}],
        })
    })
})
