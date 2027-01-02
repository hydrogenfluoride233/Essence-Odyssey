ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:kenergyengineering/pulverizer/"

    CompressorMetals.forEach(metal=>
        event.recipes.kenergyengineering.pulverizer(
            [`#c:ingots/${metal}`],
            [`eomaterials:${metal}_dust`],
            100
        )
        .id(`${id_prefix}${metal}`))
})
