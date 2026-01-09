import { Link, Head } from '@inertiajs/react';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Chào mừng" />
            <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white transition-colors duration-200 font-display min-h-screen">
                <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
                    {/* Navigation */}
                    <header className="sticky top-0 z-50 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-sm px-6 py-4 lg:px-10">
                        <div className="flex items-center gap-3 cursor-pointer">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                                <span className="material-symbols-outlined text-[28px]">lightbulb</span>
                            </div>
                            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">Ideas Market</h2>
                        </div>
                        <nav className="hidden lg:flex items-center gap-8">
                            <a className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors" href="#">Giới thiệu</a>
                            <a className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors" href="#">Cách hoạt động</a>
                            <a className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary transition-colors" href="#">Câu chuyện thành công</a>
                        </nav>
                        <div className="flex items-center gap-3">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-sm font-bold text-white shadow-sm hover:bg-blue-600 transition-all active:scale-95"
                                >
                                    Bảng điều khiển
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={route('login')}
                                        className="hidden sm:flex h-10 items-center justify-center px-5 rounded-lg text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                                    >
                                        Đăng nhập
                                    </Link>
                                    <Link
                                        href={route('register')} // Assuming register route exists, or use Create Idea publicly if preferred, but usually Register is standard
                                        className="flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-sm font-bold text-white shadow-sm hover:bg-blue-600 transition-all active:scale-95"
                                    >
                                        Bắt đầu ngay
                                    </Link>
                                </>
                            )}
                        </div>
                    </header>
                    <main className="flex-1">
                        {/* Hero Section */}
                        <section className="relative overflow-hidden py-12 lg:py-20">
                            <div className="layout-container px-4 md:px-6 lg:px-10 max-w-7xl mx-auto">
                                <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
                                    {/* Hero Content */}
                                    <div className="flex flex-col gap-6 text-left max-w-2xl">
                                        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-blue-200 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-800 px-3 py-1 text-xs font-bold text-primary">
                                            <span className="material-symbols-outlined text-[16px]">rocket_launch</span>
                                            <span>Phiên bản 2.0 đã sẵn sàng</span>
                                        </div>
                                        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                                            Nơi những <span className="text-primary">Ý tưởng Lớn</span> trở thành Hiện thực
                                        </h1>
                                        <p className="text-lg font-medium text-slate-600 dark:text-slate-400 leading-relaxed max-w-lg">
                                            Nền tảng đổi mới toàn diện - biến ý tưởng thành sản phẩm thực tế. Từ khái niệm ban đầu đến PoC hoàn chỉnh, mọi giai đoạn đều được hỗ trợ với quy trình chuyên nghiệp và cộng đồng sáng tạo.
                                        </p>
                                        <div className="flex flex-wrap gap-4 pt-2">
                                            <Link href={route('ideas.index')} className="h-12 px-8 rounded-lg bg-primary text-white text-base font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-600 hover:shadow-blue-500/30 transition-all flex items-center gap-2">
                                                <span className="material-symbols-outlined text-[20px]">explore</span>
                                                Khám phá Ý tưởng
                                            </Link>
                                            {!auth.user && (
                                                <Link href={route('login')} className="h-12 px-8 rounded-lg bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-base font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all flex items-center gap-2">
                                                    <span className="material-symbols-outlined text-[20px]">login</span>
                                                    Đăng nhập / Đăng ký
                                                </Link>
                                            )}
                                        </div>
                                        <div className="mt-4 flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                                            <div className="flex -space-x-2">
                                                <div className="h-8 w-8 rounded-full bg-slate-200 border-2 border-white dark:border-slate-900 bg-cover" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCGYIf5Rw12zp5eukjYk5PSVwaHjK7DycktZhKvop9QPeFeuwNlshVZbBo1haO9WAGdvHERvZW6aPhlex-3lqdHOk5rFi084BGOJB_M0nye00Hrd6daV1zZtdjFwGROU2iQOMejiIgq1T1VvJw1jn65hm3NSwbyyGUGXMDSsJU9yBtUtMhcnyqsPhQvbMlfMG8CLi8pWFvxw-fENnQf84qaLLrgWyankrOdfPuzarb4CodI7j2iEoJBIO1ojnsfAxCUd7UVw6xpBunV')" }}></div>
                                                <div className="h-8 w-8 rounded-full bg-slate-300 border-2 border-white dark:border-slate-900 bg-cover" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuC9R_TMHc5KKBJME_Jd83bdnOXBrB3m4rVjkiwAp6cLuU80POONVjnftUCQYRJAaHqv1u_9q-FNzt89hdHTUoVNUl53x_Wb5oZqlRmupsgPLFaa6tj3AoSlZ6QLoQqWJwmvlyh7yda0XFh8fbQxHk-INoy6gj43y3Kjv83rJ0eXv3Os-Q8AXnAEuE64lhgsBJy1IhEa9s8rCRb-6W5f_Mdo-OgkTmwWvH9nw_FmOC3XNeLFF-_a10mU7XhAwEPefGI6dVuYrCo9tstQ')" }}></div>
                                                <div className="h-8 w-8 rounded-full bg-slate-400 border-2 border-white dark:border-slate-900 bg-cover" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCcA3GXALiGkLiGF15YtvP3giOZhLB-HAh5MumydK51JrPQ2UdHHe2gsxW4d4l9siG4FbGS_sfCGmUT_wB9BVxTE-wy4vh-zgAm5_JussJIIGptBu-vvEMFIOwyfW885RvcukVYv94usPYYuW3qj4N4KlQeQMj10dn6S9xOUyJ6JizA_uyusVJfyd4lb8ZQxKboSHjt5ZoRv4XMzZG-WSf8KUQv04WBKkNllabyDp7Gqj-tNVDAyAGD7YftaZlIb4HQpqo_4_VO2Y2A')" }}></div>
                                                <div className="h-8 w-8 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-white dark:border-slate-900 flex items-center justify-center font-bold text-xs">+2k</div>
                                            </div>
                                            <p>Người dùng tích cực mỗi tháng</p>
                                        </div>
                                    </div>
                                    {/* Hero Image */}
                                    <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-slate-100 dark:bg-slate-800 group">
                                        <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 to-transparent pointer-events-none z-10"></div>
                                        <div className="w-full h-full bg-center bg-cover transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBSH5yVSH75QJzGbeR4tZWeW_eSEhszfaCcKEBpeqsvwoAImXWVMQb25FcRExOrZKJnY927vHgMXMjgIHPxEnri-z0TxIgrok72MsufvPJQcLCfTUj4qbJyIGo-PJjHBQUAHVY0dZUlttqqHrZ4zd8ueGhBAA4Jbp0HnKBB8b7yopjGmVdhO9dGYQDR-Y3Sy1QzNt4X8vxvABS9fm5W-Va_0eLbNpG-MgAQpcOdwGWGlTkOkrRG7Ap6XTsZWJoPQsGSCPADN-WZbyuH')" }}>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* Stats Section */}
                        <section className="border-y border-slate-200 dark:border-slate-800 bg-surface-light dark:bg-surface-dark py-12">
                            <div className="layout-container px-4 md:px-6 lg:px-10 max-w-7xl mx-auto">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                    <div className="flex flex-col items-center justify-center gap-2 p-4 text-center">
                                        <div className="text-4xl font-extrabold text-primary">500+</div>
                                        <p className="text-base font-medium text-slate-600 dark:text-slate-400">Ý tưởng đã gửi</p>
                                    </div>
                                    <div className="flex flex-col items-center justify-center gap-2 p-4 text-center border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-700">
                                        <div className="text-4xl font-extrabold text-primary">50</div>
                                        <p className="text-base font-medium text-slate-600 dark:text-slate-400">PoC đang hoạt động</p>
                                    </div>
                                    <div className="flex flex-col items-center justify-center gap-2 p-4 text-center border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-700">
                                        <div className="text-4xl font-extrabold text-primary">120</div>
                                        <p className="text-base font-medium text-slate-600 dark:text-slate-400">Dự án thành công</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* Feature / How It Works Section */}
                        <section className="py-16 lg:py-24">
                            <div className="layout-container px-4 md:px-6 lg:px-10 max-w-7xl mx-auto">
                                <div className="flex flex-col gap-10">
                                    <div className="flex flex-col gap-4 text-center md:text-left max-w-3xl">
                                        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                                            Quy trình Đổi mới Chuyên nghiệp
                                        </h2>
                                        <p className="text-lg text-slate-600 dark:text-slate-400">
                                            Hệ thống được thiết kế để đảm bảo mọi ý tưởng đều được đánh giá công bằng và phát triển bài bản - từ giai đoạn hình thành đến triển khai thực tế.
                                        </p>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                                        {/* Card 1 */}
                                        <div className="group flex flex-col gap-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-surface-light dark:bg-surface-dark p-8 shadow-sm transition-all hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/30 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                                <span className="material-symbols-outlined text-[28px]">lightbulb</span>
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Ươm mầm Ý tưởng</h3>
                                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                                    Đề xuất ý tưởng của bạn một cách chuyên nghiệp. Thu thập phản hồi từ cộng đồng, thảo luận với đồng nghiệp và hoàn thiện đề xuất để tạo tác động mạnh mẽ nhất.
                                                </p>
                                            </div>
                                        </div>
                                        {/* Card 2 */}
                                        <div className="group flex flex-col gap-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-surface-light dark:bg-surface-dark p-8 shadow-sm transition-all hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/30 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                                <span className="material-symbols-outlined text-[28px]">check_circle</span>
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Thẩm định & Phê duyệt</h3>
                                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                                    Ý tưởng được đánh giá bởi ban giám khảo chuyên môn và nhận phiếu ủng hộ từ cộng đồng. Quy trình minh bạch đảm bảo chỉ những dự án tiềm năng nhất được triển khai.
                                                </p>
                                            </div>
                                        </div>
                                        {/* Card 3 */}
                                        <div className="group flex flex-col gap-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-surface-light dark:bg-surface-dark p-8 shadow-sm transition-all hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800">
                                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/30 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                                <span className="material-symbols-outlined text-[28px]">rocket_launch</span>
                                            </div>
                                            <div className="flex flex-col gap-2">
                                                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Triển khai & Phát triển</h3>
                                                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                                                    Biến ý tưởng thành PoC thực tế với lộ trình rõ ràng. Theo dõi tiến độ minh bạch qua từng giai đoạn - từ nguyên mẫu đầu tiên đến sản phẩm hoàn thiện.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                        {/* CTA Section */}
                        <section className="py-16 lg:py-24 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                            <div className="layout-container px-4 md:px-6 lg:px-10 max-w-4xl mx-auto text-center">
                                <div className="flex flex-col items-center gap-8">
                                    <div className="flex flex-col gap-4">
                                        <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-5xl">
                                            Ý tưởng của bạn xứng đáng được hiện thực hóa
                                        </h2>
                                        <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                                            Tham gia cộng đồng đổi mới và biến tầm nhìn thành hành động. Mỗi sản phẩm đột phá đều bắt đầu từ một ý tưởng đơn giản.
                                        </p>
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                                        <Link href={route('ideas.create')} className="h-14 px-8 rounded-xl bg-primary text-white text-lg font-bold shadow-xl shadow-blue-500/20 hover:bg-blue-600 hover:scale-105 transition-all w-full sm:w-auto flex items-center justify-center">
                                            Gửi một Ý tưởng
                                        </Link>
                                        <Link href={route('ideas.index')} className="h-14 px-8 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white text-lg font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-all w-full sm:w-auto flex items-center justify-center">
                                            Xem các Dự án
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </main>
                    {/* Footer */}
                    <footer className="border-t border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark py-12">
                        <div className="layout-container px-4 md:px-6 lg:px-10 max-w-7xl mx-auto">
                            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                                <div className="flex items-center gap-2">
                                    <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-white">
                                        <span className="material-symbols-outlined text-[20px]">lightbulb</span>
                                    </div>
                                    <span className="text-lg font-bold text-slate-900 dark:text-white">Ideas Market</span>
                                </div>
                                <div className="flex gap-8 text-sm font-medium text-slate-600 dark:text-slate-400">
                                    <a className="hover:text-primary transition-colors" href="#">Chính sách Bảo mật</a>
                                    <a className="hover:text-primary transition-colors" href="#">Điều khoản Dịch vụ</a>
                                    <a className="hover:text-primary transition-colors" href="#">Liên hệ Hỗ trợ</a>
                                </div>
                                <div className="text-sm text-slate-500 dark:text-slate-500">
                                    © 2023 Nền tảng Ideas Market. Bảo lưu mọi quyền.
                                </div>
                            </div>
                        </div>
                    </footer>
                </div>
            </div>
        </>
    );
}
