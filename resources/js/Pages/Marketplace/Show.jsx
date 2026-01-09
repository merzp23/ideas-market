import { Head, Link, useForm } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
import { useState } from 'react';
import ConfirmationModal from '@/Components/ConfirmationModal';

export default function Show({ auth, idea, flash }) {
    const [confirmingIdeaClaim, setConfirmingIdeaClaim] = useState(false);
    const { post, processing } = useForm();

    const handleClaim = () => {
        post(route('marketplace.claim', idea.id), {
            onSuccess: () => setConfirmingIdeaClaim(false),
        });
    };

    return (
        <MainLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Marketplace / Idea Details</h2>}
        >
            <Head title={`Idea #${idea.id}`} />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="mb-6">
                        <Link
                            href={route('marketplace.index')}
                            className="text-gray-500 hover:text-gray-700 flex items-center mb-4"
                        >
                            <span className="material-symbols-outlined mr-1">arrow_back</span>
                            Back to Marketplace
                        </Link>

                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                            <div className="p-6 text-gray-900">
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="bg-green-100 text-green-800 text-sm font-bold px-3 py-1 rounded border border-green-400">
                                                GO
                                            </span>
                                            <span className="text-gray-500 text-sm font-mono">ID-{idea.id}</span>
                                        </div>
                                        <h1 className="text-3xl font-bold text-gray-900">{idea.problem_opportunity}</h1>
                                        <div className="mt-2 text-sm text-gray-500 flex items-center">
                                            <span>Proposed by {idea.proposer.name}</span>
                                            <span className="mx-2">•</span>
                                            <span>{new Date(idea.created_at).toLocaleDateString()}</span>
                                        </div>
                                    </div>

                                    {idea.claimed_by ? (
                                        <div className="bg-gray-100 border border-gray-300 text-gray-700 px-4 py-3 rounded-lg flex items-center">
                                            <span className="material-symbols-outlined mr-2">check_circle</span>
                                            Claimed by ID-{idea.claimed_by}
                                        </div>
                                    ) : (
                                        <button
                                            onClick={() => setConfirmingIdeaClaim(true)}
                                            disabled={processing}
                                            className="inline-flex justify-center items-center px-6 py-3 bg-blue-600 border border-transparent rounded-lg font-bold text-white text-lg hover:bg-blue-700 focus:bg-blue-700 focus:outline-none transition ease-in-out duration-150 shadow-lg"
                                        >
                                            Claim This Idea
                                            <span className="material-symbols-outlined ml-2">rocket_launch</span>
                                        </button>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
                                    <div className="lg:col-span-2 space-y-8">
                                        <section>
                                            <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-3">Proposed Solution</h3>
                                            <p className="text-gray-700 whitespace-pre-line leading-relaxed">{idea.proposed_solution}</p>
                                        </section>

                                        <section>
                                            <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-3">Expected Benefits</h3>
                                            <p className="text-gray-700 whitespace-pre-line leading-relaxed">{idea.ai_benefits}</p>
                                        </section>

                                        <section>
                                            <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-3">Beneficiaries</h3>
                                            <p className="text-gray-700 whitespace-pre-line leading-relaxed">{idea.beneficiaries}</p>
                                        </section>

                                        {idea.attachments && idea.attachments.length > 0 && (
                                            <section>
                                                <h3 className="text-lg font-bold text-gray-900 border-b pb-2 mb-3">Attachments</h3>
                                                <ul className="list-disc pl-5">
                                                    {idea.attachments.map(att => (
                                                        <li key={att.id} className="mb-1">
                                                            <a href={`/storage/${att.file_path}`} target="_blank" className="text-blue-600 hover:underline flex items-center">
                                                                <span className="material-symbols-outlined text-sm mr-2">description</span>
                                                                {att.original_name || att.file_path}
                                                            </a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </section>
                                        )}
                                    </div>

                                    <div className="space-y-6">
                                        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                                            <h4 className="font-bold text-gray-900 mb-4">Implementation Specifics</h4>

                                            <div className="mb-4">
                                                <span className="block text-xs font-semibold text-gray-500 uppercase">Scope</span>
                                                <p className="text-gray-800 font-medium">{idea.deployment_scope}</p>
                                            </div>

                                            <div className="mb-4">
                                                <span className="block text-xs font-semibold text-gray-500 uppercase">Timeline</span>
                                                <p className="text-gray-800 font-medium">{idea.implementation_timeline}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ConfirmationModal
                show={confirmingIdeaClaim}
                onClose={() => setConfirmingIdeaClaim(false)}
                title="Claim Idea"
                content={`Are you sure you want to claim this idea: "${idea.problem_opportunity}"? This will assign the implementation of this idea to you.`}
                onConfirm={handleClaim}
                confirmText="Claim Idea"
                processing={processing}
            />
        </MainLayout>
    );
}
