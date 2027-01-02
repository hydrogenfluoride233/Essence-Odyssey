ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:immersiveengineering/crusher/"
    const Required = ["id","output","input"]

    const recipes = [
    ]

    checkRecipe(recipes,Required)

    recipes.forEach(recipe=>
        event.recipes.immersiveengineering.crusher(
            toTagOutput(recipe.output),
            recipe.input,
            recipe.time
        )
        .id(recipe.id))

    //充能水晶：粉碎成粉
    Crystals.forEach(crystal=>
        event.recipes.immersiveengineering.crusher(
            toTagOutput(`kubejs:empowered_${crystal.id}_crystal_dust`),
            `actuallyadditions:empowered_${crystal.id}_crystal`,
            3200
        )
        .id(`${id_prefix}${crystal.id}`))

    //金属
    PressMetals.forEach(metal=>
        event.recipes.immersiveengineering.crusher(
            toTagOutput(`eomaterials:${metal}_dust`),
            `#c:ingots/${metal}`,
            3000
        )
        .id(`${id_prefix}${metal}`))

    //倍矿中间物
    OreLines.forEach(line=>{
        const crush = (name,output,input,energy)=>{
            event.recipes.immersiveengineering.crusher(toTagOutput(output),input,energy)
                .id(`${id_prefix}${line.metal}_${name}`)
        }
        crush("ore",`2x ${line.raw}`,line.oreTag,6000)
        crush("raw",`2x ${line.crushed}`,line.rawTag,3000)
        crush("raw_block",`18x ${line.crushed}`,line.blockTag,27000)
        crush("sand",`2x ${line.sand}`,line.crushed,3000)
        crush("dust_from_sand",line.dust,line.sand,1600)
        crush("dust_from_ore_dust",line.dust,line.oreDust,1600)
    })
})
