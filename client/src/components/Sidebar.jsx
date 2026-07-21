export default function Sidebar() {
    return (
        <aside className="w-64 bg-surface-container-lowest border-r border-outline-variant hidden md:flex flex-col sticky top-0 h-screen z-40">
            <div className="p-8">
                <span className="font-display-lg text-headline-md font-black text-primary">Lumina</span>
            </div>
            <nav className="flex-1 px-4 space-y-2 mt-4">
                <a href="#" className="sidebar-active flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200">
                    <span className="material-symbols-outlined" data-icon="dashboard" data-original-icon="dashboard">dashboard</span>
                    <span className="font-label-sm text-label-sm">Dashboard</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-secondary hover:bg-surface-container-high rounded-lg transition-all duration-200 group">
                    <span className="material-symbols-outlined group-hover:text-primary" data-icon="inventory_2">inventory_2</span>
                    <span className="font-label-sm text-label-sm">All Products</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-secondary hover:bg-surface-container-high rounded-lg transition-all duration-200 group">
                    <span className="material-symbols-outlined group-hover:text-primary" data-icon="shopping_bag">shopping_bag</span>
                    <span className="font-label-sm text-label-sm">All Orders</span>
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-secondary hover:bg-surface-container-high rounded-lg transition-all duration-200 group">
                    <span className="material-symbols-outlined group-hover:text-primary" data-icon="group">group</span>
                    <span className="font-label-sm text-label-sm">All Users</span>
                </a>
            </nav>
            <div className="p-4 mt-auto border-t border-outline-variant">
                <div className="flex items-center gap-3 p-2 rounded-lg bg-surface-container">
                    <div className="w-10 h-10 rounded-full overflow-hidden bg-primary-fixed flex items-center justify-center">
                        <img className="w-full h-full object-cover" data-alt="A professional studio headshot of a female administrative manager with a friendly smile, wearing business casual attire. The background is a clean, minimalist office with warm, natural sunlight casting soft shadows. The overall aesthetic is bright, high-end, and professional, perfectly matching the modern Lumina brand identity." src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqsAiAaxeADmGl5bot-kf_Cd5g45ZS25ZX_HHQrCq64-gJDRfeA42c6f0P13xA4_XcqeMAFAJHIYOA22zwUR0Jo5ZoTJrUGdTNHMsOvRiYYgmOinPelJrlQ5QIxgTwysnkVGJgefifDXwElkBa0PCB0BhETPKrGVZGSUlAiKif-WqqUGnloymdCEiIbm564uXjM8Str4dXl7lIBrZ8tozqn6788PJo4-1caHRJYGhz8Y3D8tfboIlX9dNM8Hub3TIfxjIRpPn3HA" />
                    </div>
                    <div className="overflow-hidden">
                        <p className="font-label-sm text-label-sm truncate">Alex Rivera</p>
                        <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Admin Role</p>
                    </div>
                </div>
            </div>
        </aside>
    )
}