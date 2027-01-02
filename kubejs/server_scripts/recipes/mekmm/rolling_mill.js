ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:mekmm/rolling_mill/"

    //金属
    FactoryMetals.forEach(metal=>
        event.recipes.mekmm.rolling_mill(
            `2x eomaterials:${metal}_wire`,
            `#c:ingots/${metal}`
        )
        .id(`${id_prefix}${metal}`))
})
