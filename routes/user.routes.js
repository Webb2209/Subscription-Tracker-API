import { Router } from "express";
import { getUser, getUsers, createUser, updateUser, deleteUser } from "../controllers/user.controller.js";
import authorize from "../middlewares/auth.middlewares.js";

const userRouter = Router();

userRouter.get('/', getUsers);

userRouter.get('/:id', authorize, getUser);

//userRouter.post('/', (req, res) => res.send({ title: 'Create a new user' }));
userRouter.post('/', createUser);

//userRouter.put('/:id', (req, res) => res.send({ title: 'Update a user' }));
userRouter.put('/:id', updateUser);

//userRouter.delete('/:id', (req, res) => res.send({ title: 'Delete a user' }));
userRouter.delete('/:id', deleteUser);

export default userRouter;
