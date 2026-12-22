import { Request, Response } from "express";
import User from "../models/User";
import slug from "slug";
import { checkPassword, hashPassword } from "../utils/auth";

export const createAccount = async (req: Request, res: Response) => {

    const { email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
        return res.status(400).send({ message: 'El usuario ya existe' });
    }   

    const handle = slug(req.body.handle, '');
    const handleExists = await User.findOne({ handle });
    if (handleExists) {
        return res.status(400).send({ message: 'Nombre de usuario no disponible' });
    } 

    const user = new User(req.body);
    user.password = await hashPassword(password);
    user.handle = handle;

    await user.save()
    res.status(200).send({ message: 'Usuario registrado correctamente' });
}

export const login = async (req: Request, res: Response) => {

    const { email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (!userExists) {
        return res.status(400).send({ message: 'El usuario no existe' });
    }

    //Comprobar password
    const Checkpass = await checkPassword(password, userExists.password);
    if (!Checkpass) {
        return res.status(400).send({ message: 'La contraseña es incorrecta' });
    }   

    res.status(200).send({ message: 'Bienvenido!' });
}