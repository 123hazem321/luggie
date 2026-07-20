import { PrismaClient } from "../generated/prisma/client.js"
import { PrismaPg } from "@prisma/adapter-pg"

type CartSummary = {
    id: number;
    name: string;
    quantity: number;
    price: number;
    productId: number;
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
                        id: true,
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
                let id = item?.id;
                let name = item?.product.name;
                let quantity = item?.quantity;
                let price = item?.product.price;
                let productId = item?.product.id;
                dataArr.push({ id, name, quantity, price, productId });
            })
            return res.status(200).json({ "products": dataArr });
        }
    } catch (error) {
        return res.status(500).json({ "msg": "something went wrong!", "error": error });
    }
}

export async function addCart(req: any, res: any) {
    try {
        let { productId, quantity } = req.body
        let id = req.session.userId;
        id = parseInt(id);
        let cart = await prisma.cart.findUnique({ where: { userId: id } });
        if (!cart) {
            cart = await prisma.cart.create({
                data: {
                    userId: id,
                }
            });
        }

        await prisma.cartItem.upsert({
            where: { cartId_productId: { cartId: cart.id, productId } },
            update: { quantity: { increment: 1 } },
            create: { cartId: cart.id, productId, quantity: quantity },
        })


        return res.status(201).json({ "msg": "product added to the cart successfully" })

    } catch (error) {
        return res.status(500).json({ "msg": "something went wrong!", "error": error });
    }
}


export async function addCartQuantity(req: any, res: any) {
    try {
        let { cartItemId } = req.body;
        await prisma.cartItem.update({
            where: { id: cartItemId },
            data: { quantity: { increment: 1 } },
        })
        return res.status(200).json({ "msg": "quantity added successfully" })

    } catch (error) {
        return res.status(500).json({ "msg": "something went wrong!", "error": error });
    }
}


export async function subtractCartQuantity(req: any, res: any) {
    try {
        let { cartItemId } = req.body;
        console.log(cartItemId);
        await prisma.cartItem.update({
            where: { id: cartItemId },
            data: { quantity: { decrement: 1 } },
        })
        return res.status(200).json({ "msg": "quantity subtracted successfully" })

    } catch (error) {
        return res.status(500).json({ "msg": "something went wrong!", "error": error });
    }
}

export async function deleteCartItem(req: any, res: any) {
    try {
        let { id } = req.params;
        id = parseInt(id);
        await prisma.cartItem.delete({
            where: { id: id },
        })
        return res.status(200).json({ "msg": "item deleted successfully" })
    } catch (error) {
        return res.status(500).json({ "msg": "something went wrong!", "error": error });
    }
}

export async function checkout(req: any, res: any) {
    try {
        let id = req.session.userId;
        let { totalCost } = req.body;
        console.log(`before the findUnique cart`);
        let data = await prisma.cart.findUnique({
            where: { userId: id },
            select: {
                items: {
                    select: {
                        id: true,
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
                let id = item?.id;
                let name = item?.product.name;
                let quantity = item?.quantity;
                let price = item?.product.price;
                let productId = item?.product.id;
                dataArr.push({ id, name, quantity, price, productId });
            })
            console.log(`before the order create`);
            console.log(`${id}, totalCost: ${totalCost}`);
            let order = await prisma.order.create({
                data: {
                    userId: id,
                    total: totalCost,
                }
            })
            console.log(`before the orderItems create`);
            await Promise.all(
                dataArr.map(item =>
                    prisma.orderItem.create({
                        data: {
                            orderId: order.id,
                            productId: item.productId,
                            quantity: item.quantity,
                            price: item.price,
                        }
                    })
                )
            );
            console.log(`before the cart delete`);
            await prisma.cart.delete({ where: { userId: id } });
            console.log(`before the response`);
            return res.status(201).json({ msg: "Order placed successfully", orderId: order.id });
        }
    } catch (error) {
        return res.status(500).json({ "msg": "something went wrong!", "error": error });
    }
}