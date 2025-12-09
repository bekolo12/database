import React, { useState } from 'react';
import { Department } from '../types';
import { COMPANY_DATA } from '../constants';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
    onNavigate: (deptId: number, sectionId?: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onNavigate }) => {
    const [openDeptId, setOpenDeptId] = useState<number | null>(null);

    const toggleDepartment = (id: number) => {
        setOpenDeptId(openDeptId === id ? null : id);
    };

    const handleHomeClick = () => {
        onNavigate(-1); // -1 indicates Home
        if (window.innerWidth < 1024) {
            onClose();
        }
    };

    const handleSectionClick = (deptId: number, sectionId: string) => {
        onNavigate(deptId, sectionId);
        if (window.innerWidth < 1024) {
            onClose();
        }
    };

    return (
        <>
            {/* Backdrop for mobile */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar Container */}
            <aside 
                className={`
                    fixed left-0 top-0 h-full w-72 bg-slate-900 text-white z-50 
                    transform transition-transform duration-300 ease-in-out
                    overflow-y-auto scrollbar-hide
                    ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
                `}
            >
                {/* Logo Section */}
                <div className="p-6 border-b border-slate-700 sticky top-0 bg-slate-900 z-10">
                    <div className="flex items-center gap-3">
                        <img 
                            src="https://media.licdn.com/dms/image/v2/C4D0BAQGxApknM8O3Vg/company-logo_200_200/company-logo_200_200/0/1630525227090?e=2147483647&v=beta&t=Qk8mPjKVPMDQ5qxJqJQxQxPqPqPqPqPqPqPqPqPqPqQ" 
                            alt="Agile Logo" 
                            className="w-12 h-12 rounded-lg bg-white p-1 object-contain"
                            onError={(e) => {
                                (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Agile&background=0066CC&color=fff&size=48';
                            }}
                        />
                        <div>
                            <h1 className="text-xl font-bold text-white">Agile</h1>
                            <p className="text-xs text-slate-400">FTTH Database System</p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="p-4 space-y-2">
                    <div className="mb-6">
                        <button 
                            onClick={handleHomeClick}
                            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                        >
                            <i className="fas fa-home"></i>
                            <span>Dashboard Home</span>
                        </button>
                    </div>

                    <p className="text-xs text-slate-500 uppercase tracking-wider px-4 mb-2">Departments</p>

                    {COMPANY_DATA.departments.map((dept: Department) => (
                        <div key={dept.id} className="department-nav">
                            <button 
                                onClick={() => toggleDepartment(dept.id)}
                                className={`
                                    w-full flex items-center justify-between px-4 py-3 rounded-lg 
                                    hover:bg-slate-800 transition-colors text-left
                                    ${openDeptId === dept.id ? 'bg-slate-800' : ''}
                                `}
                            >
                                <div className="flex items-center gap-3">
                                    <i className={`fas fa-${dept.icon} text-${dept.color}-400`}></i>
                                    <span className="text-sm font-medium">{dept.name}</span>
                                </div>
                                <i 
                                    className={`
                                        fas fa-chevron-down text-xs transition-transform duration-300
                                        ${openDeptId === dept.id ? 'rotate-180' : ''}
                                    `}
                                ></i>
                            </button>
                            <div className={`dropdown-content ${openDeptId === dept.id ? 'open' : ''}`}>
                                <div className="pl-4 pr-2 py-1 space-y-1">
                                    {dept.sections.map(section => (
                                        <button 
                                            key={section.id}
                                            onClick={() => handleSectionClick(dept.id, section.id)}
                                            className="w-full text-left block py-2 px-3 text-sm text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors border-l-2 border-transparent hover:border-blue-500 ml-2"
                                        >
                                            {section.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </nav>

                {/* Footer */}
                <div className="mt-8 p-4 border-t border-slate-700 bg-slate-900/50">
                    <div className="flex items-center gap-2 text-slate-400 text-sm">
                        <i className="fas fa-network-wired"></i>
                        <span>FTTH Management v2.0</span>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
