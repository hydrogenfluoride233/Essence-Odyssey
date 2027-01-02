ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:kenergyengineering/refiner/"

    OreLines.forEach(line=>
        event.recipes.kenergyengineering.refiner(
            [line.sand],
            [`2x ${line.oreDust}`],
            120
        )
        .id(`${id_prefix}${line.metal}_ore_dust`))
})
