import { useEffect } from 'react';
import Checkbox from '@/Components/Checkbox';
import GuestLayout from '@/Layouts/GuestLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <div className="font-display bg-background-light dark:bg-background-dark text-[#111418] dark:text-white overflow-hidden min-h-screen">
            <Head title="Đăng nhập" />

            <div className="relative flex min-h-screen w-full flex-row">
                {/* Left Side: Visual/Brand Area */}
                <div className="hidden lg:flex flex-1 relative bg-background-dark overflow-hidden items-end">
                    <div
                        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-60 mix-blend-overlay"
                        style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAZMK-gOcdVdy_6FV1mv3avf-0Jzp2UiMFY2hwTtPHmlR6T-OnXf-TtfP3QRniQu85qa2OeGG0G2w1fdqwzHvHvYzr7srgyU3qVFgmhOZNwxK_FzGs5Ip6Pvoi9iiYJUOAwKDioR2pwhpFfSzUihr2OumKNv6gTTPJenQ9TigdD6DSJgO_s087O8vjvSJhy3GCuX40E8N86Jlt1TQP1Vrhc8WszNnZvJfAp_EJ8spc0bQ9CCeDn7t58nRK-DoyW8JNcJtqn_zQ57yrw')" }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/90 to-blue-900/80 mix-blend-multiply z-10"></div>
                    <div className="relative z-20 p-16 w-full max-w-2xl">
                        <div className="mb-8 size-16 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20">
                            <span className="material-symbols-outlined text-white text-4xl">lightbulb</span>
                        </div>
                        <h1 className="text-white text-5xl font-bold leading-tight tracking-tight mb-6">
                            Biến ý tưởng của bạn thành hiện thực.
                        </h1>
                        <p className="text-blue-100 text-xl font-medium leading-relaxed max-w-lg">
                            Tăng tốc quy trình đổi mới của bạn. Từ tia sáng ý tưởng đầu tiên đến Chế bản Thử nghiệm (PoC) hoàn chỉnh.
                        </p>
                        <div className="mt-12 flex gap-4">
                            <div className="flex -space-x-3 overflow-hidden">
                                <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALICDwrUO17K4x9apAJHIniyWl02A78AWz1WBSjcztMAlM07lZRT9zGToH8rCOCgVYN6ITB9Mkre65_Jbv06hAPXZ4BScMvEj0JDBbtKFgfS6ITq4ygYniqi2_QbV2gCPumboNxT0bNpogsimuPeLawM_9EsJFzSNOHBTml4MAkkKi9G9n5cDQ7mUM532XU3VK17HFKqYoiFVpTYvXLP-PEM1xrzPaNmGbRttR5DWNtLu3W9Z8XWSByJoT8VUi0jv2eJ3Sh6iYGewU" alt="User avatar 1" />
                                <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCj35gJbLC4WRrMGh8iFW8OXF2IRze2jPQwtXRPZKvMCPz5ZVxMtN8LG6YfVfC0vb2PFTsuLVNigyYtGZL34bv_aisHSsUOf6vJXz1i0NTVg_6_24f0YOLLorkC-spOCdzLYc9kayXIwFlyKGDRKonzN8-LMvnkMuItk_pADRp3AYwsxIReh55biuCEiVsdzoF0Of6rhKBFootvUZ-4d81egl2uy9rtC3LlJV8ikgi57yeZnmjgJqjeP4opogHMOMhPF4UNj60QgAVV" alt="User avatar 2" />
                                <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhBrWmHqXyWzuA6DIc-JO4LFwEcDmIgA_RTT1gW_bXX1O8Nf6PRoaDe05GyaRR4Zn51jHciFS0z9x11ZKxQ2Xa0ulnNXcYbuJnl55rWZ0cgmdAbW5-CXn5R-W4oPsmr0_YPiGMpMZ8CT38GSOgWuiD5nRXoC3rU3xG6hbedzsnPi5hyd_7n1_zzkuTxgjIP5SrC95rdkJdSOIJBUNL0pLaKXAjs3ewm1CjH4aTRHU0YEe4JppnDmDpLtfAZSRElTYPXKd9yu9caTxZ" alt="User avatar 3" />
                            </div>
                            <div className="flex flex-col justify-center">
                                <span className="text-white text-sm font-bold">Được tin dùng bởi hơn 500 nhà đổi mới</span>
                                <div className="flex items-center gap-1">
                                    <span className="material-symbols-outlined text-yellow-400 text-sm">star</span>
                                    <span className="material-symbols-outlined text-yellow-400 text-sm">star</span>
                                    <span className="material-symbols-outlined text-yellow-400 text-sm">star</span>
                                    <span className="material-symbols-outlined text-yellow-400 text-sm">star</span>
                                    <span className="material-symbols-outlined text-yellow-400 text-sm">star</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Login Form */}
                <div className="flex flex-1 flex-col justify-center items-center bg-white dark:bg-background-dark relative px-4 sm:px-12 xl:px-24 py-12 overflow-y-auto">
                    {/* Mobile Logo */}
                    <div className="lg:hidden absolute top-8 left-8 flex items-center gap-3">
                        <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined">lightbulb</span>
                        </div>
                        <span className="font-bold text-lg text-[#111418] dark:text-white">Ideas Market</span>
                    </div>

                    <div className="w-full max-w-[480px] flex flex-col">
                        <div className="mb-10">
                            <div className="hidden lg:flex items-center gap-3 mb-8">
                                <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                                    <span className="material-symbols-outlined text-2xl">lightbulb</span>
                                </div>
                                <span className="font-bold text-xl text-[#111418] dark:text-white tracking-tight">Ideas Market</span>
                            </div>
                            <h2 className="text-[#111418] dark:text-white text-3xl sm:text-4xl font-black leading-tight tracking-[-0.033em] mb-3">
                                Chào mừng trở lại
                            </h2>
                            <p className="text-[#617589] dark:text-gray-400 text-base font-normal leading-normal">
                                Quản lý quy trình đổi mới của bạn từ Ý tưởng đến PoC.
                            </p>
                        </div>

                        <form onSubmit={submit} className="flex flex-col gap-6">
                            {/* Email */}
                            <label className="flex flex-col w-full">
                                <p className="text-[#111418] dark:text-white text-base font-medium leading-normal pb-2">Email công việc</p>
                                <div className="relative">
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary h-14 placeholder:text-[#617589] p-[15px] pl-12 text-base font-normal leading-normal transition-all"
                                        placeholder="name@company.com"
                                        required
                                    />
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#617589]">
                                        <span className="material-symbols-outlined">mail</span>
                                    </div>
                                </div>
                                <InputError message={errors.email} className="mt-2" />
                            </label>

                            {/* Password */}
                            <label className="flex flex-col w-full">
                                <div className="flex justify-between items-center pb-2">
                                    <p className="text-[#111418] dark:text-white text-base font-medium leading-normal">Mật khẩu</p>
                                    {canResetPassword && (
                                        <Link href={route('password.request')} className="text-primary text-sm font-bold hover:underline">
                                            Quên mật khẩu?
                                        </Link>
                                    )}
                                </div>
                                <div className="relative group">
                                    <input
                                        type="password"
                                        value={data.password}
                                        onChange={(e) => setData('password', e.target.value)}
                                        className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111418] dark:text-white focus:outline-0 focus:ring-2 focus:ring-primary/50 border border-[#dbe0e6] dark:border-gray-700 bg-white dark:bg-gray-800 focus:border-primary h-14 placeholder:text-[#617589] p-[15px] pl-12 text-base font-normal leading-normal transition-all"
                                        placeholder="Nhập mật khẩu của bạn"
                                        required
                                    />
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#617589]">
                                        <span className="material-symbols-outlined">lock</span>
                                    </div>
                                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer text-[#617589] hover:text-[#111418] dark:hover:text-white transition-colors">
                                        <span className="material-symbols-outlined">visibility</span>
                                    </div>
                                </div>
                                <InputError message={errors.password} className="mt-2" />
                            </label>

                            {/* Submit Button */}
                            <button
                                disabled={processing}
                                className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-14 bg-primary hover:bg-blue-600 text-white text-base font-bold leading-normal tracking-[0.015em] transition-colors shadow-lg shadow-primary/20 mt-2 disabled:opacity-50"
                            >
                                <span className="truncate">Đăng nhập</span>
                            </button>
                        </form>

                        <div className="relative my-8">
                            <div aria-hidden="true" className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-[#f0f2f4] dark:border-gray-800"></div>
                            </div>
                            <div className="relative flex justify-center">
                                <span className="bg-white dark:bg-background-dark px-4 text-sm font-medium text-[#617589]">Bảo mật bởi Ideas Market</span>
                            </div>
                        </div>

                        <div className="flex items-center justify-center gap-2">
                            <span className="text-[#617589] dark:text-gray-400 text-sm">Chưa có tài khoản?</span>
                            <Link href={route('register')} className="text-primary text-sm font-bold hover:underline cursor-pointer">
                                Đăng ký
                            </Link>
                        </div>
                    </div>

                    <div className="absolute bottom-6 w-full text-center">
                        <div className="flex justify-center gap-6 text-xs text-[#617589] opacity-60">
                            <a href="#" className="hover:text-primary transition-colors">Chính sách Bảo mật</a>
                            <a href="#" className="hover:text-primary transition-colors">Điều khoản Dịch vụ</a>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
