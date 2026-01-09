import React from 'react';
import { Head, useForm, Link } from '@inertiajs/react'; // Import useForm
import MainLayout from '@/Layouts/MainLayout';
import { useState } from 'react';
import ConfirmationModal from '@/Components/ConfirmationModal';

export default function Index({ auth, ideas }) {
    // We can use a helper form for claiming if we want to handle submissions smoothly
    // But direct Link method="post" is simpler for buttons.
    // However, to show processing state, useForm or useForm helper on button is good.
    // Let's use Inertia Link with as="button" method="post".
    // Actually, distinct form components inside loop is okay, or just Link.

    // Better: Helper component for the Card to manage its own form state if needed?
    // Or just Link. Link is easiest.

    const [confirmingIdeaClaim, setConfirmingIdeaClaim] = useState(null);
    const { post, processing } = useForm();

    const handleClaim = () => {
        post(route('marketplace.claim', confirmingIdeaClaim.id), {
            onSuccess: () => setConfirmingIdeaClaim(null),
        });
    };

    return (
        <MainLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Marketplace</h2>}
        >
            <Head title="Chợ ý tưởng" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="mb-6 flex justify-between items-center">
                        <div className="flex items-center space-x-2">
                            <span className="text-2xl font-bold text-gray-800">Available Ideas</span>
                            {/* Icon could go here */}
                        </div>
                        {/* Search/Filter could go here */}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {ideas.map((idea) => (
                            <div key={idea.id} className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 flex flex-col h-full border border-gray-100 hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-4">
                                    <span className="bg-green-100 text-green-800 text-xs font-bold px-2.5 py-0.5 rounded border border-green-400">
                                        GO
                                    </span>
                                    <span className="text-gray-400 text-xs">ID-{idea.id}</span>
                                </div>

                                <Link href={route('marketplace.show', idea.id)} className="block mb-2 group-hover:text-blue-600 transition-colors">
                                    <h3 className="text-lg font-bold text-gray-900 line-clamp-2" title={idea.problem_opportunity}>
                                        {idea.problem_opportunity}
                                    </h3>
                                </Link>

                                <p className="text-gray-600 text-sm mb-4 flex-grow line-clamp-3">
                                    {idea.proposed_solution}
                                </p>

                                <div className="mt-auto pt-4 border-t border-gray-100">
                                    <div className="flex items-center justify-between mb-4 text-xs text-gray-500">
                                        <div className="flex items-center">
                                            <span className="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold mr-2">
                                                {idea.proposer.name.charAt(0)}
                                            </span>
                                            {idea.proposer.name}
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <span className="flex items-center">
                                                <span className="material-symbols-outlined text-sm mr-1">visibility</span>
                                                124
                                            </span>
                                            <span className="flex items-center">
                                                <span className="material-symbols-outlined text-sm mr-1">thumb_up</span>
                                                18
                                            </span>
                                        </div>
                                    </div>

                                    {idea.claimed_by ? (
                                        <button
                                            disabled
                                            className="w-full inline-flex justify-center items-center px-4 py-2 bg-gray-300 border border-transparent rounded-md font-semibold text-xs text-gray-600 uppercase tracking-widest cursor-not-allowed"
                                        >
                                            Đã được nhận bởi ID-{idea.claimed_by}
                                        </button>
                                    ) : (
                                        <button
                                            onClick={() => setConfirmingIdeaClaim(idea)}
                                            disabled={processing}
                                            className="w-full inline-flex justify-center items-center px-4 py-2 bg-blue-600 border border-transparent rounded-md font-semibold text-xs text-white uppercase tracking-widest hover:bg-blue-700 focus:bg-blue-700 active:bg-blue-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition ease-in-out duration-150"
                                        >
                                            Nhận ý tưởng
                                            <span className="material-symbols-outlined text-sm ml-2">arrow_forward</span>
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}

                        {ideas.length === 0 && (
                            <div className="col-span-full text-center py-12 text-gray-500">
                                Hiện không có ý tưởng nào trong chợ ý tưởng.
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <ConfirmationModal
                show={!!confirmingIdeaClaim}
                onClose={() => setConfirmingIdeaClaim(null)}
                title="Nhận ý tưởng"
                content={`Bạn có chắc chắn muốn nhận ý tưởng "${confirmingIdeaClaim?.problem_opportunity}"? Hành động này sẽ chỉ định ý tưởng cho bạn triển khai.`}
                onConfirm={handleClaim}
                confirmText="Nhận ý tưởng"
                processing={processing}
            />
        </MainLayout>
    );
}
