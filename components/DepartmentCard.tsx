import React from 'react';
import { Department, Section } from '../types';
import { COLOR_CLASSES } from '../constants';

interface DepartmentCardProps {
    department: Department;
    onSectionClick: (deptId: number, sectionId: string) => void;
}

const DepartmentCard: React.FC<DepartmentCardProps> = ({ department, onSectionClick }) => {
    const colors = COLOR_CLASSES[department.color];
    const activeLinks = department.sections.reduce((acc, section) => 
        acc + section.labels.filter(l => l.hyperlinked).length, 0);

    return (
        <div className="card-hover bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 flex flex-col h-full">
            <div className={`${colors.bg} p-5 text-white`}>
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                        <i className={`fas fa-${department.icon} text-2xl`}></i>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold leading-tight">{department.name}</h3>
                        <p className="text-sm opacity-90 mt-1 font-light">
                            {department.sections.length} Sections • {activeLinks} Active Links
                        </p>
                    </div>
                </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
                {department.description && (
                    <p className="text-sm text-slate-500 mb-5 flex items-start gap-2 bg-slate-50 p-3 rounded-lg">
                        <i className="fas fa-info-circle mt-0.5 text-slate-400"></i>
                        {department.description}
                    </p>
                )}
                
                <div className="space-y-3 mt-auto">
                    {department.sections.map((section: Section) => (
                        <button 
                            key={section.id}
                            onClick={() => onSectionClick(department.id, section.id)}
                            className={`
                                w-full text-left p-3.5 rounded-xl transition-all group border border-transparent
                                ${colors.light} hover:shadow-md hover:border-${department.color}-200
                            `}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2.5">
                                    <i className={`fas fa-folder ${colors.text}`}></i>
                                    <span className="font-semibold text-slate-700">{section.name}</span>
                                </div>
                                <i className={`fas fa-arrow-right ${colors.text} opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all`}></i>
                            </div>
                            
                            <div className="flex gap-2 flex-wrap">
                                {section.labels.filter(l => l.hyperlinked).slice(0, 3).map((l, idx) => (
                                    <span key={idx} className="text-[10px] font-bold px-2 py-1 bg-white rounded-md text-slate-500 shadow-sm border border-slate-100">
                                        {l.name.split(' ')[0]}
                                    </span>
                                ))}
                                {section.labels.filter(l => l.hyperlinked).length > 3 && (
                                    <span className="text-[10px] font-bold px-2 py-1 bg-white rounded-md text-slate-400 shadow-sm border border-slate-100">
                                        +{section.labels.filter(l => l.hyperlinked).length - 3}
                                    </span>
                                )}
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DepartmentCard;
