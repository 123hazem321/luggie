import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from '../Axios';
import { useAuth } from "../Auth";

async function createOrder({ totalCost }) {
    try {
        console.log(totalCost);
        const credentials = { totalCost };
        const response = await api.post('/cart-checkout', credentials, { withCredentials: true })
        return response?.data
    } catch (err) {
        const msg = err?.response?.data?.msg || err?.response?.data?.message;
        if (msg) throw new Error(msg);
        throw err;
    }
}

export default function CheckoutButton({ totalCost }) {
    const { user } = useAuth();
    const { userId } = user;
    const queryClient = useQueryClient();

    const { mutate: checkout, isPending } = useMutation({
        mutationFn: (({ totalCost }) => createOrder({ totalCost: totalCost })),
        onSuccess: (data) => {
            // Invalidate cart query so it refreshes
            queryClient.invalidateQueries(["cart", userId]);
            alert(`${data.msg || data.message} ID: ${data.orderId}`);
        },
        onError: (error) => {
            alert("Checkout failed. Please try again.");
            console.error(error);
        }
    });

    return (
        <button onClick={() => checkout({ totalCost })} disabled={isPending} className="w-full bg-primary-container text-on-primary-fixed font-label-sm text-label-sm py-4 rounded-lg hover:-translate-y-1 transition-transform duration-200 shadow-md flex justify-center items-center gap-2">
            {isPending ? "Processing..." : "Proceed to Checkout"}
            <span className="material-symbols-outlined text-lg">arrow_forward</span>
        </button>
    );
}