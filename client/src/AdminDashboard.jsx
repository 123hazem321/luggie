import { useNavigate } from 'react-router-dom'
export default function AdminDashboard() {
    const navigate = useNavigate();

    function searchRedirect(e) {
        e.preventDefault();
        navigate("/search");
    }

    return (
        <div className="bg-surface text-on-surface">
            <div className="flex min-h-screen">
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
                <main className="flex-1 flex flex-col min-w-0">
                    <header className="h-20 bg-surface flex items-center justify-between px-margin-desktop sticky top-0 z-30 custom-shadow-sm border-b border-surface-container-highest">
                        <div className="flex items-center flex-1 max-w-xl">
                            <div className="relative w-full">
                                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline" data-icon="search">search</span>
                                <input className="w-full pl-12 pr-4 py-2 bg-surface-container rounded-full border-transparent focus:border-primary focus:ring-1 focus:ring-primary text-body-md transition-all" placeholder="Search analytics, orders, or customers..." type="text" />
                            </div>
                        </div>
                        <div className="flex items-center gap-6 ml-gutter">
                            <button className="relative p-2 text-secondary hover:text-primary transition-colors">
                                <span className="material-symbols-outlined" data-icon="notifications">notifications</span>
                                <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-surface"></span>
                            </button>
                            <button className="p-2 text-secondary hover:text-primary transition-colors">
                                <span className="material-symbols-outlined" data-icon="settings">settings</span>
                            </button>
                        </div>
                    </header>
                    <div className="p-margin-desktop max-w-container-max mx-auto w-full">
                        <div className="mb-10">
                            <h1 className="font-display-lg text-display-lg-mobile md:text-headline-md text-on-background">Admin Overview</h1>
                            <p className="text-on-surface-variant font-body-md">Welcome back, Alex. Here's what's happening with Lumina today.</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-12">
                            <div className="bg-surface-container-lowest p-6 rounded-xl custom-shadow-sm hover:-translate-y-1 transition-transform duration-300 border border-surface-container">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="p-3 bg-primary-container/20 rounded-lg">
                                        <span className="material-symbols-outlined text-primary text-3xl" data-icon="inventory_2">inventory_2</span>
                                    </div>
                                    <span className="text-success text-label-sm font-semibold flex items-center text-green-600">
                                        <span className="material-symbols-outlined text-sm mr-1" data-icon="trending_up">trending_up</span>
                                        +12%
                                    </span>
                                </div>
                                <h3 className="text-on-surface-variant font-label-sm uppercase tracking-wider mb-1">Total Products</h3>
                                <p className="text-3xl font-extrabold text-on-surface">124</p>
                            </div>
                            <div className="bg-surface-container-lowest p-6 rounded-xl custom-shadow-sm hover:-translate-y-1 transition-transform duration-300 border border-surface-container">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="p-3 bg-secondary-container/30 rounded-lg">
                                        <span className="material-symbols-outlined text-on-secondary-container text-3xl" data-icon="shopping_cart">shopping_cart</span>
                                    </div>
                                    <span className="text-success text-label-sm font-semibold flex items-center text-green-600">
                                        <span className="material-symbols-outlined text-sm mr-1" data-icon="trending_up">trending_up</span>
                                        +8%
                                    </span>
                                </div>
                                <h3 className="text-on-surface-variant font-label-sm uppercase tracking-wider mb-1">Total Orders</h3>
                                <p className="text-3xl font-extrabold text-on-surface">850</p>
                            </div>
                            <div className="bg-surface-container-lowest p-6 rounded-xl custom-shadow-sm hover:-translate-y-1 transition-transform duration-300 border border-surface-container">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="p-3 bg-tertiary-container/30 rounded-lg">
                                        <span className="material-symbols-outlined text-on-tertiary-container text-3xl" data-icon="group">group</span>
                                    </div>
                                    <span className="text-error text-label-sm font-semibold flex items-center">
                                        <span className="material-symbols-outlined text-sm mr-1" data-icon="trending_flat">trending_flat</span>
                                        0%
                                    </span>
                                </div>
                                <h3 className="text-on-surface-variant font-label-sm uppercase tracking-wider mb-1">Total Clients</h3>
                                <p className="text-3xl font-extrabold text-on-surface">1,200</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter mb-12">
                            <div className="lg:col-span-2 bg-surface-container-lowest p-8 rounded-xl custom-shadow-sm border border-surface-container flex flex-col">
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="font-headline-md text-on-surface">Sales Performance</h2>
                                    <select className="bg-surface border-outline-variant rounded-lg text-label-sm px-3 py-1 outline-none focus:ring-1 focus:ring-primary">
                                        <option>Last 7 Days</option>
                                        <option>Last 30 Days</option>
                                    </select>
                                </div>
                                <div className="flex-1 flex items-end justify-between h-64 gap-4 px-4 pb-4 border-b border-outline-variant">
                                    <div className="w-full flex flex-col items-center gap-2 group">
                                        <div className="w-full bg-primary-container/20 rounded-t-lg relative flex items-end overflow-hidden group-hover:bg-primary-container transition-colors h-2/5">
                                            <div className="w-full bg-primary chart-bar h-0"></div>
                                        </div>
                                        <span className="text-[10px] text-on-surface-variant font-bold">MON</span>
                                    </div>
                                    <div className="w-full flex flex-col items-center gap-2 group">
                                        <div className="w-full bg-primary-container/20 rounded-t-lg relative flex items-end overflow-hidden group-hover:bg-primary-container transition-colors h-[65%]">
                                            <div className="w-full bg-primary chart-bar h-0"></div>
                                        </div>
                                        <span className="text-[10px] text-on-surface-variant font-bold">TUE</span>
                                    </div>
                                    <div className="w-full flex flex-col items-center gap-2 group">
                                        <div className="w-full bg-primary-container/20 rounded-t-lg relative flex items-end overflow-hidden group-hover:bg-primary-container transition-colors h-[85%]">
                                            <div className="w-full bg-primary chart-bar h-0"></div>
                                        </div>
                                        <span className="text-[10px] text-on-surface-variant font-bold">WED</span>
                                    </div>
                                    <div className="w-full flex flex-col items-center gap-2 group">
                                        <div className="w-full bg-primary-container/20 rounded-t-lg relative flex items-end overflow-hidden group-hover:bg-primary-container transition-colors h-[55%]">
                                            <div className="w-full bg-primary chart-bar h-0"></div>
                                        </div>
                                        <span className="text-[10px] text-on-surface-variant font-bold">THU</span>
                                    </div>
                                    <div className="w-full flex flex-col items-center gap-2 group">
                                        <div className="w-full bg-primary-container/20 rounded-t-lg relative flex items-end overflow-hidden group-hover:bg-primary-container transition-colors h-[95%]">
                                            <div className="w-full bg-primary chart-bar h-0"></div>
                                        </div>
                                        <span className="text-[10px] text-on-surface-variant font-bold">FRI</span>
                                    </div>
                                    <div className="w-full flex flex-col items-center gap-2 group">
                                        <div className="w-full bg-primary-container/20 rounded-t-lg relative flex items-end overflow-hidden group-hover:bg-primary-container transition-colors h-[45%]">
                                            <div className="w-full bg-primary chart-bar h-0"></div>
                                        </div>
                                        <span className="text-[10px] text-on-surface-variant font-bold">SAT</span>
                                    </div>
                                    <div className="w-full flex flex-col items-center gap-2 group">
                                        <div className="w-full bg-primary-container/20 rounded-t-lg relative flex items-end overflow-hidden group-hover:bg-primary-container transition-colors h-[30%]">
                                            <div className="w-full bg-primary chart-bar h-0"></div>
                                        </div>
                                        <span className="text-[10px] text-on-surface-variant font-bold">SUN</span>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-surface-container-lowest p-8 rounded-xl custom-shadow-sm border border-surface-container">
                                <h2 className="font-headline-md text-on-surface mb-6">Inventory Status</h2>
                                <div className="space-y-6">
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-label-sm">
                                            <span className="text-on-surface">Electronics</span>
                                            <span className="font-bold">42%</span>
                                        </div>
                                        <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                                            <div className="bg-primary h-full w-[42%]"></div>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-label-sm">
                                            <span className="text-on-surface">Home Decor</span>
                                            <span className="font-bold">28%</span>
                                        </div>
                                        <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                                            <div className="bg-secondary h-full w-[28%]"></div>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-label-sm">
                                            <span className="text-on-surface">Fashion</span>
                                            <span className="font-bold">20%</span>
                                        </div>
                                        <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                                            <div className="bg-tertiary h-full w-[20%]"></div>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="flex justify-between text-label-sm">
                                            <span className="text-on-surface">Lifestyle</span>
                                            <span className="font-bold">10%</span>
                                        </div>
                                        <div className="w-full h-2 bg-surface-container rounded-full overflow-hidden">
                                            <div className="bg-primary-fixed-dim h-full w-[10%]"></div>
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-10 pt-6 border-t border-outline-variant">
                                    <button className="w-full py-3 bg-primary-container text-on-primary-container font-bold rounded-lg hover:shadow-lg transition-all transform active:scale-95">
                                        Generate Full Report
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="bg-surface-container-lowest rounded-xl custom-shadow-sm border border-surface-container overflow-hidden">
                            <div className="p-8 border-b border-outline-variant flex items-center justify-between bg-surface-bright">
                                <h2 className="font-headline-md text-on-surface">Recent Orders</h2>
                                <button className="text-primary font-bold text-label-sm flex items-center gap-1 hover:underline">
                                    View All <span className="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span>
                                </button>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-surface text-on-surface-variant border-b border-outline-variant">
                                            <th className="px-8 py-4 font-label-sm uppercase tracking-wider">Order ID</th>
                                            <th className="px-8 py-4 font-label-sm uppercase tracking-wider">Customer</th>
                                            <th className="px-8 py-4 font-label-sm uppercase tracking-wider">Product</th>
                                            <th className="px-8 py-4 font-label-sm uppercase tracking-wider">Date</th>
                                            <th className="px-8 py-4 font-label-sm uppercase tracking-wider">Status</th>
                                            <th className="px-8 py-4 font-label-sm uppercase tracking-wider">Total</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-outline-variant">
                                        <tr className="hover:bg-surface-container-low transition-colors group">
                                            <td className="px-8 py-4 font-bold text-primary">#ORD-2841</td>
                                            <td className="px-8 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center text-xs font-bold">JS</div>
                                                    <span className="text-body-md">Julian Smith</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-4 text-on-surface-variant">Lumina Aura Projector</td>
                                            <td className="px-8 py-4 text-on-surface-variant">Oct 24, 2023</td>
                                            <td className="px-8 py-4">
                                                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-[12px] font-bold">Shipped</span>
                                            </td>
                                            <td className="px-8 py-4 font-bold">$129.00</td>
                                        </tr>
                                        <tr className="hover:bg-surface-container-low transition-colors group">
                                            <td className="px-8 py-4 font-bold text-primary">#ORD-2840</td>
                                            <td className="px-8 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-xs font-bold text-on-primary-fixed">MK</div>
                                                    <span className="text-body-md">Maria Kotto</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-4 text-on-surface-variant">Velvet Accent Chair</td>
                                            <td className="px-8 py-4 text-on-surface-variant">Oct 24, 2023</td>
                                            <td className="px-8 py-4">
                                                <span className="px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-[12px] font-bold">Processing</span>
                                            </td>
                                            <td className="px-8 py-4 font-bold">$449.50</td>
                                        </tr>
                                        <tr className="hover:bg-surface-container-low transition-colors group">
                                            <td className="px-8 py-4 font-bold text-primary">#ORD-2839</td>
                                            <td className="px-8 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-tertiary-fixed flex items-center justify-center text-xs font-bold">LB</div>
                                                    <span className="text-body-md">Lucas Bennet</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-4 text-on-surface-variant">Smart Kitchen Hub</td>
                                            <td className="px-8 py-4 text-on-surface-variant">Oct 23, 2023</td>
                                            <td className="px-8 py-4">
                                                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-[12px] font-bold">Shipped</span>
                                            </td>
                                            <td className="px-8 py-4 font-bold">$299.00</td>
                                        </tr>
                                        <tr className="hover:bg-surface-container-low transition-colors group">
                                            <td className="px-8 py-4 font-bold text-primary">#ORD-2838</td>
                                            <td className="px-8 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center text-xs font-bold">AM</div>
                                                    <span className="text-body-md">Ava Mitchell</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-4 text-on-surface-variant">Minimalist Desk Lamp</td>
                                            <td className="px-8 py-4 text-on-surface-variant">Oct 23, 2023</td>
                                            <td className="px-8 py-4">
                                                <span className="px-3 py-1 rounded-full bg-red-100 text-red-700 text-[12px] font-bold">Cancelled</span>
                                            </td>
                                            <td className="px-8 py-4 font-bold">$89.00</td>
                                        </tr>
                                        <tr className="hover:bg-surface-container-low transition-colors group">
                                            <td className="px-8 py-4 font-bold text-primary">#ORD-2837</td>
                                            <td className="px-8 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center text-xs font-bold">RH</div>
                                                    <span className="text-body-md">Robert Hayes</span>
                                                </div>
                                            </td>
                                            <td className="px-8 py-4 text-on-surface-variant">Wireless Audio Set</td>
                                            <td className="px-8 py-4 text-on-surface-variant">Oct 22, 2023</td>
                                            <td className="px-8 py-4">
                                                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-[12px] font-bold">Shipped</span>
                                            </td>
                                            <td className="px-8 py-4 font-bold">$199.99</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div className="p-6 bg-surface-container-low flex justify-center">
                                <div className="flex items-center gap-2">
                                    <button className="w-8 h-8 flex items-center justify-center rounded bg-surface border border-outline-variant text-secondary hover:bg-primary-container hover:text-on-primary-container transition-colors"><span className="material-symbols-outlined text-sm" data-icon="chevron_left">chevron_left</span></button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded bg-primary-container text-on-primary-container font-bold">1</button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded bg-surface border border-outline-variant text-secondary hover:bg-primary-container transition-colors">2</button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded bg-surface border border-outline-variant text-secondary hover:bg-primary-container transition-colors">3</button>
                                    <button className="w-8 h-8 flex items-center justify-center rounded bg-surface border border-outline-variant text-secondary hover:bg-primary-container hover:text-on-primary-container transition-colors"><span className="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span></button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <footer className="w-full mt-auto bg-surface-container-highest border-t border-outline-variant py-12 px-margin-desktop">
                        <div className="max-w-container-max mx-auto grid grid-cols-2 md:grid-cols-4 gap-gutter">
                            <div className="col-span-2 md:col-span-1">
                                <span className="font-headline-md text-headline-md font-bold text-primary block mb-4">Lumina Admin</span>
                                <p className="text-on-surface-variant font-body-md max-w-xs">© 2024 Lumina Retail. Internal Management System. All rights reserved.</p>
                            </div>
                            <div>
                                <h4 className="font-bold text-on-surface mb-4 uppercase text-[12px] tracking-widest">Resources</h4>
                                <ul className="space-y-2">
                                    <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="#">About Us</a></li>
                                    <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="#">Shipping Policy</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold text-on-surface mb-4 uppercase text-[12px] tracking-widest">Support</h4>
                                <ul className="space-y-2">
                                    <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="#">Contact Support</a></li>
                                    <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="#">Returns</a></li>
                                </ul>
                            </div>
                            <div>
                                <h4 className="font-bold text-on-surface mb-4 uppercase text-[12px] tracking-widest">Legal</h4>
                                <ul className="space-y-2">
                                    <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="#">Privacy Policy</a></li>
                                    <li><a className="text-on-surface-variant hover:text-primary transition-colors font-body-md" href="#">Terms of Service</a></li>
                                </ul>
                            </div>
                        </div>
                    </footer>
                </main>
            </div>

        </div>
    )
}


{/* <script>
        document.addEventListener('DOMContentLoaded', () => {
            // Animate chart bars on load
            const bars = document.querySelectorAll('.chart-bar');
            setTimeout(() => {
                    bars.forEach(bar => {
                        const parentHeight = bar.parentElement.style.height;
                        bar.style.height = '100%';
                    });
            }, 500);

                // Active State Logic - Ensure Dashboard is highlighted
                const currentPath = window.location.pathname;
                const navLinks = document.querySelectorAll('aside nav a');
            
            navLinks.forEach(link => {
                    link.addEventListener('click', (e) => {
                        navLinks.forEach(l => l.classList.remove('sidebar-active', 'bg-primary-container', 'text-on-primary-container', 'font-bold'));
                        navLinks.forEach(l => l.classList.add('text-secondary'));
                        link.classList.add('sidebar-active');
                        link.classList.remove('text-secondary');
                    });
            });
        });
            </script> */}