import { PrismaClient } from "../generated/prisma/client.js"
import { PrismaPg } from "@prisma/adapter-pg"

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL!
})

const prisma = new PrismaClient({
    adapter
})

export async function getClientsNum(req: any, res: any) {
    try {
        let isAdmin = req.session.isAdmin;
        if (isAdmin) {
            let count = await prisma.user.count({ where: { isadmin: false } });
            if (count) {
                return res.status(200).json({ 'count': count, 'msg': 'user count found' })
            } else {
                return res.status(404).json({ 'msg': 'not found' })
            }
        } else {
            return res.status(403).json({ 'msg': 'not authorized' })
        }
    } catch (error) {
        return res.status(500).json({ 'msg': 'internal server error', 'error': error })
    }
}

export async function getProductsNum(req: any, res: any) {
    try {
        let isAdmin = req.session.isAdmin;
        if (isAdmin) {
            let count = await prisma.product.count();
            if (count) {
                return res.status(200).json({ 'count': count, 'msg': 'user count found' })
            } else {
                return res.status(404).json({ 'msg': 'not found' })
            }
        } else {
            return res.status(403).json({ 'msg': 'not authorized' })
        }
    } catch (error) {
        return res.status(500).json({ 'msg': 'internal server error', 'error': error })
    }
}

export async function getOrdersNum(req: any, res: any) {
    try {
        let isAdmin = req.session.isAdmin;
        if (isAdmin) {
            let count = await prisma.order.count();
            if (count) {
                return res.status(200).json({ 'count': count, 'msg': 'user count found' })
            } else {
                return res.status(404).json({ 'msg': 'not found' })
            }
        } else {
            return res.status(403).json({ 'msg': 'not authorized' })
        }
    } catch (error) {
        return res.status(500).json({ 'msg': 'internal server error', 'error': error })
    }
}



export async function getClientsAll(req: any, res: any) {
    try {
        let isAdmin = req.session.isAdmin;
        if (isAdmin) {
            let count = await prisma.user.findMany({
                where: {
                    isadmin: false
                },
                select: {
                    name: true
                }
            });
            if (count) {
                return res.status(200).json({ 'count': count, 'msg': 'user count found' })
            } else {
                return res.status(404).json({ 'msg': 'not found' })
            }
        } else {
            return res.status(403).json({ 'msg': 'not authorized' })
        }
    } catch (error) {
        return res.status(500).json({ 'msg': 'internal server error', 'error': error })
    }
}

export async function getProductsAll(req: any, res: any) {
    try {
        let isAdmin = req.session.isAdmin;
        if (isAdmin) {
            let products = await prisma.product.findMany({
                select: {
                    name: true,
                    price: true,
                    stock: true,
                    category: true
                }
            });
            if (products) {
                return res.status(200).json({ 'products': products, 'msg': 'user count found' })
            } else {
                return res.status(404).json({ 'msg': 'not found' })
            }
        } else {
            return res.status(403).json({ 'msg': 'not authorized' })
        }
    } catch (error) {
        return res.status(500).json({ 'msg': 'internal server error', 'error': error })
    }
}

export async function getOrdersAll(req: any, res: any) {
    try {
        let isAdmin = req.session.isAdmin;
        if (isAdmin) {
            let { page, limit } = req.query;
            let id = req.session.userId;
            page = parseInt(page, 10);
            limit = parseInt(limit, 10);

            const totalCount = await prisma.order.count({
                where: {
                    userId: id,
                },
            });

            const orders = await prisma.order.findMany({
                select: {
                    id: true,
                    total: true,
                    createdAt: true,
                    user: {
                        select: {
                            name: true
                        }
                    }
                },
                skip: (page - 1) * limit,
                take: limit,
            });

            if (!orders[0]?.id) {
                return res.status(404).json({ "msg": "no orders found" });
            }

            const orderIds = orders.map((o) => o.id);
            if (orderIds.length === 0) {
                return res.status(200).json({
                    "orders": [],
                    "meta": {
                        totalCount: totalCount,
                        totalPages: Math.ceil(totalCount / limit),
                        currentPage: page,
                        hasNextPage: page * limit < totalCount,
                        hasPrevPage: page > 1,
                    },
                });
            }

            const dataArr = orders.map((order) => {

                const isoString = order.createdAt;
                const date = new Date(isoString);

                const formatted = date.toLocaleDateString("en-GB");

                return {
                    id: order.id,
                    total: order.total,
                    userName: order.user.name,
                    date: formatted
                };

            });

            return res.status(200).json({
                "orders": dataArr,
                "meta": {
                    totalCount: totalCount,
                    totalPages: Math.ceil(totalCount / limit),
                    currentPage: page,
                    hasNextPage: page * limit < totalCount,
                    hasPrevPage: page > 1,
                },
            });
        } else {
            return res.status(403).json({ "msg": "not Authorized" })
        }
    } catch (error) {
        return res.status(500).json({ "msg": "something went wrong!", "error": error });
    }
}

export async function deleteClients(req: any, res: any) {
    try {
        let isAdmin = req.session.isAdmin;
        if (isAdmin) {
            let { id: userId } = req.params;
            await prisma.user.delete({
                where: { id: userId }
            });

            return res.status(204).json({
                'msg': 'user deleted successfully'
            });
        } else {
            return res.status(403).json({ "msg": "not Authorized" })
        }
    } catch (error) {
        return res.status(500).json({ "msg": "something went wrong!", "error": error });
    }
}

export async function deleteProducts(req: any, res: any) {
    try {
        let isAdmin = req.session.isAdmin;
        if (isAdmin) {
            let { id: productId } = req.params;
            await prisma.product.delete({
                where: { id: productId }
            });

            return res.status(204).json({
                'msg': 'product deleted successfully'
            });
        } else {
            return res.status(403).json({ "msg": "not Authorized" })
        }
    } catch (error) {
        return res.status(500).json({ "msg": "something went wrong!", "error": error });
    }
}

export async function deleteOrders(req: any, res: any) {
    try {
        let isAdmin = req.session.isAdmin;
        if (isAdmin) {
            let { id: orderId } = req.params;
            orderId = parseInt(orderId);
            await prisma.order.delete({
                where: { id: orderId }
            });
            console.log(`after the query`)
            return res.status(204).json({
                'msg': 'order deleted successfully'
            });
        } else {
            return res.status(403).json({ "msg": "not Authorized" })
        }
    } catch (error: any) {
        if (error.code === 'P2025') {
            res.status(404).json({ msg: 'Order not found' });
        } else {
            res.status(500).json({ msg: 'Something went wrong', error });
        }
    }
}

