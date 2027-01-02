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
