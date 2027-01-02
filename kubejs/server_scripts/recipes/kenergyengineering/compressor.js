ServerEvents.recipes(event=>{
    const id_prefix = "kubejs:kenergyengineering/compressor/"

    CompressorMetals.forEach(metal=>{
        MetalForms.forEach(part=>{
            const mold = {
                type:"static",
                form:"item",
                key:`kenergyengineering:mould_${part.mould}`,
                chance:0,
            }

            event.recipes.kenergyengineering.compressor(
                [`${part.input}x #c:ingots/${metal}`,mold],
                [`${part.output}x eomaterials:${metal}_${part.form}`],
                100
            )
            .id(`${id_prefix}${metal}_${part.suffix}`)
        })
    })
})
