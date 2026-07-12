import Joi from "joi"


export function productValidation(data){
    const schema  = Joi.object({
        name:Joi.string().required(),
        amuont:Joi.number().required(),
        category: Joi.string().required()
    })
    return schema.validate(data, {convert:false})
    }
