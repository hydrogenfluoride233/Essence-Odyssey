ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:create/splashing/"
    const Required = ["id","output","input"]

    const recipes = [
        {
            output:[
                [0.25,"eternal_starlight:dusted_shard"],
                [0.12,"eternal_starlight:deepsilver_nugget"],
                [0.12,"eternal_starlight:oxidized_golem_steel_nugget"],
            ],
            input:"eternal_starlight:dusted_gravel",
            id:`${id_prefix}dusted_gravel`,
        },
        {
            output:[
                [0.1,"minecraft:iron_nugget"],
                [0.1,"minecraft:copper_nugget"],
                [0.1,"minecraft:gold_nugget"],
                [0.1,"create:zinc_nugget"],
                [0.1,"occultism:silver_nugget"],
                [0.1,"immersiveengineering:nugget_aluminum"],
                [0.1,"immersiveengineering:nugget_nickel"],
                [0.1,"mekanism:nugget_osmium"],
                [0.1,"mekanism:nugget_tin"],
                [0.1,"mekanism:nugget_lead"],
                [0.1,"mekanism:nugget_uranium"],
            ],
            input:"immersiveengineering:slag_gravel",
            id:`${id_prefix}slag_gravel`,
        },
        {
            output:"9x occultism:iesnium_nugget",
            input:"kubejs:crushed_raw_iesnium",
            id:`${id_prefix}iesnium_nugget`,
        },
    ]

    checkRecipe(recipes,Required)

    recipes.forEach(recipe=>
        event.recipes.create.splashing(
            toCreateOutput(recipe.output),
            toCreateInput(recipe.input)
        )
        .id(recipe.id))

    //倍矿中间物
    OreLines.forEach(line=>{
        const output = [`9x ${line.nugget}`]
        if(line.wash) output.push(line.wash)
        event.recipes.create.splashing(toCreateOutput(output),line.crushed)
            .id(`${id_prefix}crushed_raw_${line.metal}`)
    })
})
