// Crea la cuenta de administrador con el mail y la contraseña del .env.
// Si ya existe un usuario con ese mail, solo le da el rol Admin (no le cambia la contraseña)
// y le crea un carrito si no tenía.
// Uso: npm run create-admin

import mongoose from "mongoose";
import dotenv from "dotenv";

import userModel from "../dao/models/userModel.js";
import cartModel from "../dao/models/cartModel.js";

dotenv.config();

const { URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

if (!URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error("Faltan URI, ADMIN_EMAIL o ADMIN_PASSWORD en el .env");
    process.exit(1);
}

try {
    await mongoose.connect(URI);

    const existing = await userModel.findOne({ email: ADMIN_EMAIL });

    if (existing) {
        const update = { role: "Admin" };
        // Igual que un usuario normal, el admin necesita un carrito (las rutas de carrito lo asumen)
        if (!existing.cart) update.cart = (await cartModel.create({ products: [] }))._id;
        await userModel.updateOne({ _id: existing._id }, update);
        console.log(`${ADMIN_EMAIL} ya existía: ahora es Admin.`);
    } else {
        const cart = await cartModel.create({ products: [] });
        await userModel.create({
            firstName: "Admin",
            email: ADMIN_EMAIL,
            password: ADMIN_PASSWORD,
            role: "Admin",
            cart: cart._id,
        });
        console.log(`Cuenta Admin creada: ${ADMIN_EMAIL}`);
    }
} catch (error) {
    console.error("Error creando el admin:", error.message);
    process.exitCode = 1;
} finally {
    await mongoose.disconnect();
}
