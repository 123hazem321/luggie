import { PrismaClient } from "../generated/prisma/client.js"
import { PrismaPg } from "@prisma/adapter-pg"

type CartSummary = {
    name: string;
    quantity: number;
    price: number;
};

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!
})

const prisma = new PrismaClient({
    adapter
})

export async function getCart(req: any, res: any) {
    try {
        let id = req.session.userId;
        let data = await prisma.cart.findUnique({
            where: { userId: id },
            select: {
                items: {
                    select: {
                        quantity: true,
                        product: true,
                    },
                }
            }
        })
        if (!data?.items[0]?.product.id) {
            return res.status(404).json({ "msg": 'no products found' })
        }
        if (data?.items[0]?.product.id) {
            let dataArr: CartSummary[] = []
            data.items.forEach((item) => {
                let name = item?.product.name;
                let quantity = item?.quantity;
                let price = item?.product.price;
                dataArr.push({ name, quantity, price });
            })
            return res.status(200).json({ "products": dataArr });
        }
    } catch (error) {
        return res.status(500).json({ "msg": "something went wrong!", "error": error });
    }
}