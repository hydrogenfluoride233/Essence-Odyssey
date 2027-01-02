ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:ifeu/infuser/"

    OreLines.forEach(line=>
        event.recipes.ifeu.infuser(
            `2x ${line.sand}`,
            line.crushed,
            toFluidStack("500x minecraft:water"),
            500
        )
        .id(`${id_prefix}${line.metal}_sand`))
})
