import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function MainLayout({ children }) {
    const { auth } = usePage().props;
    const user = auth.user;
    const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

    const navItems = [
        { name: 'Bảng điều khiển', href: route('dashboard'), icon: 'dashboard', active: route().current('dashboard') },
        { name: 'Ý tưởng của tôi', href: route('ideas.index'), icon: 'lightbulb', active: route().current('ideas.index') || route().current('ideas.create') },
        { name: 'Sắc bén ý tưởng', href: route('sharpening.index'), icon: 'edit', active: route().current('sharpening.*'), show: user.can_sharpen },
        { name: 'Điều phối', href: route('orchestrator.index'), icon: 'account_tree', active: route().current('orchestrator.*'), show: user.can_orchestrate },
        { name: 'Đánh giá ý tưởng', href: route('evaluation.index'), icon: 'fact_check', active: route().current('evaluation.*'), show: user.can_judge },
        { name: 'Hội đồng phê duyệt', href: route('committee.index'), icon: 'groups', active: route().current('committee.*'), show: user.can_decide },
        { name: 'Chợ ý tưởng', href: route('marketplace.index'), icon: 'storefront', active: route().current('marketplace.*') },
        { name: 'Admin', href: route('admin.users.index'), icon: 'settings', active: route().current('admin.*'), show: user.is_admin },
    ];

    return (
        <div className="bg-background-light text-slate-900 font-display h-screen overflow-hidden flex selection:bg-primary/20">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-slate-200 flex-col hidden md:flex shrink-0 z-20">
                <div className="h-20 flex items-center gap-3 px-6 border-b border-slate-100">
                    <div className="bg-blue-600 text-white p-1.5 rounded-lg shadow-sm">
                        <span className="material-symbols-outlined text-2xl">lightbulb</span>
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-slate-900 text-lg font-bold leading-none tracking-tight">Ideas Market</h1>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-1">
                    {navItems.map((item) => (
                        (item.show !== false) && (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all border shadow-sm group ${item.active
                                    ? 'bg-blue-50 text-blue-700 font-semibold border-blue-100'
                                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900 border-transparent'
                                    }`}
                            >
                                <span className={`material-symbols-outlined text-[22px] transition-colors ${!item.active && 'group-hover:text-blue-600'}`}>
                                    {item.icon}
                                </span>
                                <span className="text-sm font-medium">{item.name}</span>
                            </Link>
                        )
                    ))}
                </div>

                <div className="p-4 border-t border-slate-200 bg-slate-50/50">
                    <div className="flex items-center gap-3 mb-4 px-1">
                        <div className="bg-white rounded-full h-10 w-10 flex items-center justify-center text-slate-400 border border-slate-200 shadow-sm">
                            <span className="material-symbols-outlined">person</span>
                        </div>
                        <div className="flex flex-col overflow-hidden">
                            <p className="text-sm font-bold text-slate-700 truncate">{user.name}</p>
                            <p className="text-xs text-slate-500 truncate">{user.email}</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0 bg-background-light overflow-y-auto">
                <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0 sticky top-0 z-10">
                    <button
                        onClick={() => setShowingNavigationDropdown((previousState) => !previousState)}
                        className="md:hidden p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                    >
                        <span className="material-symbols-outlined">menu</span>
                    </button>

                    <div className="flex items-center">
                        <h2 className="text-2xl font-bold text-slate-800 hidden md:block">
                            Chào mừng trở lại, {user.name.split(' ')[0]}!
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors px-2"
                        >
                            Đăng xuất
                        </Link>
                    </div>
                </header>

                {/* Content */}
                {children}
            </main>
        </div>
    );
}
