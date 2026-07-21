import { useParams, useNavigate } from "react-router-dom";
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import axios from 'axios';
import { useAuth } from './Auth';
import api from './Axios';
import Spinner from './components/Spinner';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import RelatedItems from "./components/relatedProducts";
import toast from 'react-hot-toast';



async function fetchProduct(id) {
    try {
        const res = await api.get(`/product`, {
            params: {
                id: id
            },
        });
        return res.data.product;
    } catch (err) {
        const msg = err?.response?.data?.msg || err?.response?.data?.message;
        if (msg) throw new Error(msg);
        throw err;
    }

}

export default function ProductDetails() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [quantity, setQuantity] = useState(1);
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["product", id],
        queryFn: () => fetchProduct(id),
        enabled: Boolean(id)
    })

    if (isLoading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center items-center min-h-[408px]">
                <Spinner />
            </div>
        )
    };

    if (isError) {
        if (axios.isAxiosError(error)) {
            return (
                <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface mt-8 text-center">
                    Error: {error.response?.data?.msg}
                </h1>
            );
        }
    }

    async function addToCart(items) {
        try {
            let res = await api.post('/addToCart', items, { withCredentials: true });
            return res?.data?.msg;
        } catch (err) {
            const msg = err?.response?.data?.msg || err?.response?.data?.message;
            if (msg) throw new Error(msg);
            throw err;
        }
    }


    function CartBtn() {
        const { user, loading: authLoading } = useAuth();
        const { userId } = user;
        const queryClient = useQueryClient();

        const { mutate: addCart, isPending } = useMutation({
            mutationFn: (items) => addToCart(items) ,
            onSuccess: (data) => {
                queryClient.invalidateQueries({ queryKey: ["cart", userId] });
                toast.success(data);
            },
            onError: (error, postId, context) => {
                toast.error("Failed to add item. Please try again.");
            }
        });

        return (
            <button onClick={() => addCart({ productId: data.id, userId: userId, quantity: quantity })} disabled={isPending} className="bg-primary-container text-on-primary-container py-4 rounded-lg font-bold hover:brightness-95 transition-all flex items-center justify-center gap-2 shadow-md">
                <span className="material-symbols-outlined">shopping_bag</span>
                {isPending ? 'Adding...' : 'Add to Cart'}
            </button>
        )
    }

    function BuyNowBtn() {
        const { user, loading: authLoading } = useAuth();
        const { userId } = user;
        const queryClient = useQueryClient();

        const { mutate: addCartNow, isPending } = useMutation({
            mutationFn: (items) => {
                addToCart(items)
                navigate("/cart");
            },
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ["cart", userId] });
                console.log('hello');
                console.log("Item added to cart!");
            },
            onError: (error, postId, context) => {
                console.log('hello');
                console.log("Failed to add item. Please try again.");
                console.log(error);
            }
        });

        return (
            <button onClick={() => {addCartNow({ productId: data.id, userId: userId, quantity: quantity })}} disabled={isPending} className="bg-on-background text-white py-4 rounded-lg font-bold hover:bg-opacity-90 transition-all shadow-md">
                {isPending ? 'Buying...' : 'Buy It Now'}
            </button>
        )
    }

    function cartRedirect(e) {
        e.preventDefault();
        navigate("/cart");
    }

    return (
        <div className="bg-surface text-on-surface font-body-md selection:bg-primary-container selection:text-on-primary-container">
            <Navbar />
            <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12">
                <nav className="flex items-center gap-2 mb-8 text-secondary font-label-sm text-label-sm">
                    <a href="#" className="hover:text-primary capitalize">{data.category}</a>
                    <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                    <span className="text-on-surface font-bold">{data.name}</span>
                </nav>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
                    <div className="lg:col-span-7 grid grid-cols-6 gap-4 h-fit">
                        <div className="col-span-6 md:col-span-5 aspect-[4/5] bg-surface-container rounded-xl overflow-hidden shadow-[0px_4px_20px_rgba(0,0,0,0.05)] hover:-translate-y-1 transition-transform duration-300">
                            <img className="w-full h-full object-cover" data-alt="A high-end architectural photograph of a Solace Lounge Chair in a bright, sun-drenched minimalist living room. The chair features a sculptural oak wood frame with soft cream-colored linen upholstery. Warm afternoon light creates long, soft shadows on the white oak floors. The overall aesthetic is professional, airy, and premium, emphasizing clean lines and natural textures in a high-key lighting setup." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVASope0ikBY5t_hI-Am1237tO_YFRIKGEQ4ITYCEnp9Bs4Ey728zs1BlJhEzetphtkj7deHn0ksFaL6onx_eaSY1RsGM5l9xHh6wdZue4-YckWT3cUXauykPA_YTontLAbSZu2IVh1SVYRZ-wvG05Zcp7vG9g7AvQFkXDTvLotyWvAai3vj8plMU7bdTbEcYxBVbRneP9h-7uEVPWPnROeaPSPQUCHp3HXUyHPRrQw0ztrD8lD-uG-kWx7Mp9-foa00i4du32qQ" />
                        </div>
                        <div className="col-span-6 md:col-span-1 flex md:flex-col gap-4">
                            <button className="flex-1 aspect-square bg-surface-container rounded-lg overflow-hidden active-thumb shadow-sm hover:opacity-80 transition-opacity">
                                <img className="w-full h-full object-cover" data-alt="Close-up macro detail shot of the cream linen fabric on the Solace Lounge Chair, showing the intricate weave and soft texture. The lighting is warm and bright, highlighting the premium quality of the material against a clean, white background in a professional studio setting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3RqH8gPdGpz_1itzuH79-yepDeYY9JmFpEhJ3g0WilmEbi7z5DAkq-94H8opECqbEL0gr9bHvHkSj48uvoFJBoqgehDCVjzydByqytlD0LgcMJEaboHo6fsZHLqwaTXd0kImr0n7l1f0nZv2p2MLhtaLeEHvA0eKcHhktLHi-_MRU6x06bfdyudxwt0ppFz1UO87ycYfEl5wBW25U1Auowas0irYw77BZqAbu4f89OzAMLvj9KbJdR9DSCPhmmQK1NUXEZXdHEA" />
                            </button>
                            <button className="flex-1 aspect-square bg-surface-container rounded-lg overflow-hidden shadow-sm hover:opacity-80 transition-opacity">
                                <img className="w-full h-full object-cover" data-alt="Detail shot of the solid oak joinery on the Solace Lounge Chair's armrest. The wood grain is smooth and light-toned, reflecting a sunny, professional craftmanship. The background is a soft-focus white gallery wall, maintaining the minimalist and airy brand identity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJS6EyszlAg-1C0yvh-sj5C8TxzGe4jdILMFEYCTxzBlLu4SDXZX3obiczUu8I9oedPX73bf3NCorsWRoyUnHJbsZvCPpw9-DM3qYuE1bmSJ7PomwNO3aWaFQcn1b289mAcK1sdVXg0UjYpOIzgy5EVbRDhOqehAm5ckmUkgXha4-uiIMUuvBfKEWs1qbvmm_kAR09pNFm-YV-mOf_aZmOoJ41gRpX0GLcf8pTuPu2Iev5MVqiAo92u6UI4O4QztXRQciLZsB0PA" />
                            </button>
                            <button className="flex-1 aspect-square bg-surface-container rounded-lg overflow-hidden shadow-sm hover:opacity-80 transition-opacity">
                                <img className="w-full h-full object-cover" data-alt="The Solace Lounge Chair photographed from a low side angle to emphasize its sculptural silhouette. The chair is positioned in a wide, white-walled space with a single potted olive tree in the background, creating an atmosphere of effortless joy and modern tranquility." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjV9y-4Hx9eg3mZOxdhhNC-WP81YZnSFlwbGuqIlH39-HIE7GeqAp2zWtJ81jgLYx9tnklfFpxW6sXPevaYHeT7BC6Pb3rrNLrF3ydX3_FwPM-D2H_RyeYYs7fGTK5kkXTVgehvS5XCtOuJ1JcFl0Xrb0ED4eoaaSAqIgCTLPcZGwFrFGXF7taHbM4Laj_fD2rkcyBxOt4TIKzfCFosFOWAv_UBgyjhN0UHrbQsAs1PT98vxVG0fq3dn64r5B55Q-34pOJfRcbDw" />
                            </button>
                        </div>
                    </div>                    <div className="lg:col-span-5 space-y-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <span className="bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full font-label-sm text-label-sm">New Arrival</span>
                                <div className="flex text-primary">
                                    <span className="material-symbols-outlined text-[18px] [font-variation-settings:'FILL'_1]" >star</span>
                                    <span className="material-symbols-outlined text-[18px] [font-variation-settings:'FILL'_1]" >star</span>
                                    <span className="material-symbols-outlined text-[18px] [font-variation-settings:'FILL'_1]" >star</span>
                                    <span className="material-symbols-outlined text-[18px] [font-variation-settings:'FILL'_1]" >star</span>
                                    <span className="material-symbols-outlined text-[18px] [font-variation-settings:'FILL'_1]" >star</span>
                                    <span className="ml-2 text-secondary font-label-sm">(124 Reviews)</span>
                                </div>
                            </div>
                            <h1 className="font-display-lg text-display-lg text-on-surface leading-tight">{data.name}</h1>
                            <p className="text-3xl font-bold text-primary">${data.price}</p>
                            <p className="text-secondary font-body-lg text-body-lg">
                                {data.description}
                            </p>
                        </div>
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <p className="font-label-sm text-label-sm text-on-surface">Finish: <span className="text-secondary">Natural Oak</span></p>
                                <div className="flex gap-3">
                                    <button className="w-8 h-8 rounded-full bg-[#E5D3B3] ring-2 ring-primary ring-offset-2"></button>
                                    <button className="w-8 h-8 rounded-full bg-[#4A3728] ring-1 ring-outline-variant ring-offset-1"></button>
                                    <button className="w-8 h-8 rounded-full bg-[#1A1A1A] ring-1 ring-outline-variant ring-offset-1"></button>
                                </div>
                            </div>
                            <div className="flex items-end gap-4">
                                <div className="space-y-3">
                                    <p className="font-label-sm text-label-sm text-on-surface">Quantity</p>
                                    <div className="flex items-center bg-surface-container rounded-lg border border-outline-variant">
                                        <button className="p-3 hover:text-primary transition-colors" onClick={() => { setQuantity(quantity - 1) }}>
                                            <span className="material-symbols-outlined">remove</span>
                                        </button>
                                        <input className="w-12 bg-transparent border-none text-center focus:ring-0 font-bold" min="1" type="number" value={quantity} onChange={(e) => { setQuantity(parseInt(e.target.value)) }} />
                                        <button className="p-3 hover:text-primary transition-colors" onClick={() => { setQuantity(quantity + 1) }}>
                                            <span className="material-symbols-outlined">add</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                            <CartBtn />
                            <BuyNowBtn />
                        </div>
                        <div className="grid grid-cols-2 gap-4 py-8 border-y border-surface-container-highest">
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary">local_shipping</span>
                                <span className="font-label-sm text-label-sm">Free White Glove Delivery</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary">verified</span>
                                <span className="font-label-sm text-label-sm">10-Year Warranty</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary">eco</span>
                                <span className="font-label-sm text-label-sm">Sustainable Materials</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary">published_with_changes</span>
                                <span className="font-label-sm text-label-sm">30-Day Free Returns</span>
                            </div>
                        </div>
                    </div>
                </div>
                <section className="mt-24 pt-12 border-t border-surface-container-highest">
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="font-display-lg text-[32px] text-on-surface">Complete the Look</h2>
                        </div>
                        <button onClick={(e) => { cartRedirect(e) }} className="hidden sm:flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                            View Entire Collection
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </div>
                    <RelatedItems category={data.category} />
                </section>
            </main>
            {/* <!-- Footer --> */}
            <Footer />
        </div>
    )
}