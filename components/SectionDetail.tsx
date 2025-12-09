import React from 'react';
import { Department, Section, Label } from '../types';
import { COLOR_CLASSES, LABEL_ICONS } from '../constants';

interface SectionDetailProps {
    department: Department;
    section: Section;
    onBack: () => void;
}

const SectionDetail: React.FC<SectionDetailProps> = ({ department, section, onBack }) => {
    const colors = COLOR_CLASSES[department.color];

    return (
        <div className="animate-fade-in-up">
            <button 
                onClick={onBack}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-8 font-medium transition-colors hover:underline group"
            >
                <i className="fas fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
                <span>Back to Departments</span>
            </button>

            <div className="mb-10 flex items-center gap-5">
                <div className={`w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center text-white shadow-lg shadow-${department.color}-200`}>
                    <i className={`fas fa-${department.icon} text-2xl`}></i>
                </div>
                <div>
                    <p className={`text-sm ${colors.text} font-bold tracking-wider uppercase mb-1`}>{department.name}</p>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800">{section.name}</h2>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {section.labels.map((label: Label, index: number) => {
                    const icon = LABEL_ICONS[label.name] || 'fa-link';
                    
                    if (label.hyperlinked && label.url) {
                        return (
                            <a 
                                key={index}
                                href={label.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="label-btn group relative block p-6 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-blue-200/50 hover:shadow-xl transition-all"
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                                        <i className={`fas ${icon} text-xl`}></i>
                                    </div>
                                    <div className="flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full backdrop-blur-md">
                                        <span className="w-2 h-2 bg-green-400 rounded-full pulse-dot"></span>
                                        <span className="text-xs font-medium">Active</span>
                                    </div>
                                </div>
                                <h4 className="text-lg font-bold mb-2">{label.name}</h4>
                                <p className="text-xs text-blue-100 truncate opacity-80 mb-4">{label.url}</p>
                                <div className="flex items-center gap-2 text-sm font-medium text-white/90 group-hover:text-white">
                                    <span>Access Database</span>
                                    <i className="fas fa-external-link-alt text-xs group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"></i>
                                </div>
                            </a>
                        );
                    } else {
                        return (
                            <div key={index} className="label-btn p-6 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-200 opacity-70 hover:opacity-100 transition-opacity">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="w-12 h-12 bg-slate-200 rounded-xl flex items-center justify-center text-slate-400">
                                        <i className={`fas ${icon} text-xl`}></i>
                                    </div>
                                    <div className="flex items-center gap-2 bg-slate-200/50 px-3 py-1 rounded-full">
                                        <span className="w-2 h-2 bg-slate-400 rounded-full"></span>
                                        <span className="text-xs font-medium text-slate-500">Offline</span>
                                    </div>
                                </div>
                                <h4 className="text-lg font-bold text-slate-400 mb-2">{label.name}</h4>
                                <p className="text-xs text-slate-400 mt-1">Resource not available</p>
                            </div>
                        );
                    }
                })}
            </div>
        </div>
    );
};

export default SectionDetail;
