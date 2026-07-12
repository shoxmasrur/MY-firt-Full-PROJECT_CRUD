import Joi from "joi"



export function categoryValidation(data){
        const schema = Joi.object({
            name:Joi.string().min(6).required()
        })
        return schema.validate(data)
    }

