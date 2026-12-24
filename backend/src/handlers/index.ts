import { Request, Response } from "express";
import User from "../models/User";
import slug from "slug";
import { checkPassword, hashPassword } from "../utils/auth";
import { generateJWT } from "../utils/jwt";

export const createAccount = async (req: Request, res: Response) => {

    const { email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
        return res.status(409).json({ error: 'El usuario ya existe' });
    }   

    const handle = slug(req.body.handle, '');
    const handleExists = await User.findOne({ handle });
    if (handleExists) {
        return res.status(409).json({ error: 'Nombre de usuario no disponible' });
    } 

    const user = new User(req.body);
    user.password = await hashPassword(password);
    user.handle = handle;

    await user.save()
    res.status(201).send({ message: 'Usuario registrado correctamente' });
}

export const login = async (req: Request, res: Response) => {

    const { email, password } = req.body;

    const userExist = await User.findOne({ email });
    if (!userExist) {
        return res.status(404).json({ error: 'El usuario no existe' });
    }

    //Comprobar password
    const Checkpass = await checkPassword(password, userExist.password);
    if (!Checkpass) {
        return res.status(409).json({ error: 'La contraseña es incorrecta' });
    }   

    const token = generateJWT({ id: userExist._id });

    res.send(token);
}