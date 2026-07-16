import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaPg } from "@prisma/adapter-pg";
const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL
});
const prisma = new PrismaClient({
    adapter
});
export async function getCart(req, res) {
    try {
        let id = req.session.userId;
        let data = await prisma.cart.findMany({
            where: { userId: id },
            select: {
                quantity: true,
                product: true,
            }
        });
        if (!data?.[0]?.product.id) {
            return res.status(404).json({ "msg": 'no products found' });
        }
        if (data?.[0].product.id) {
            let dataArr = [];
            data.forEach((item) => {
                let name = item?.product.name;
                let quantity = item?.quantity;
                let price = item?.product.price;
                dataArr.push({ name, quantity, price });
            });
            return res.status(200).json({ "products": dataArr });
        }
    }
    catch (error) {
        return res.status(500).json({ "msg": "something went wrong!", "error": error });
    }
}
