import React from 'react';

const Stats: React.FC = () => {
    return (
        <section className="bg-white shadow-sm border-b border-gray-100">
            <div className="max-w-6xl mx-auto px-6 py-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 divide-x divide-gray-100">
                    <div className="text-center p-2">
                        <div className="text-3xl font-bold text-blue-600 mb-1">6</div>
                        <div className="text-slate-500 text-sm font-medium uppercase tracking-wide">Departments</div>
                    </div>
                    <div className="text-center p-2">
                        <div className="text-3xl font-bold text-orange-500 mb-1">7</div>
                        <div className="text-slate-500 text-sm font-medium uppercase tracking-wide">Sections</div>
                    </div>
                    <div className="text-center p-2">
                        <div className="text-3xl font-bold text-green-600 mb-1">12+</div>
                        <div className="text-slate-500 text-sm font-medium uppercase tracking-wide">Active Links</div>
                    </div>
                    <div className="text-center p-2">
                        <div className="text-3xl font-bold text-purple-600 mb-1">5</div>
                        <div className="text-slate-500 text-sm font-medium uppercase tracking-wide">Database Types</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Stats;
