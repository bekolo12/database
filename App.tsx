import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import DepartmentCard from './components/DepartmentCard';
import SectionDetail from './components/SectionDetail';
import Footer from './components/Footer';
import { COMPANY_DATA } from './constants';
import { ViewState } from './types';

const App: React.FC = () => {
    const [view, setView] = useState<ViewState>({ type: 'home' });
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const handleNavigate = (deptId: number, sectionId?: string) => {
        if (deptId === -1) {
            setView({ type: 'home' });
        } else if (sectionId) {
            setView({ type: 'section', deptId, sectionId });
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const currentDepartment = view.type === 'section' 
        ? COMPANY_DATA.departments.find(d => d.id === view.deptId)
        : null;
        
    const currentSection = currentDepartment && view.type === 'section'
        ? currentDepartment.sections.find(s => s.id === view.sectionId)
        : null;

    useEffect(() => {
        // Simple hash router fallback if needed, but standard state navigation is smoother for this SPA
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setIsSidebarOpen(false); // Reset sidebar state on desktop
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <Sidebar 
                isOpen={isSidebarOpen} 
                onClose={() => setIsSidebarOpen(false)}
                onNavigate={handleNavigate}
            />

            {/* Mobile Menu Toggle */}
            <button 
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden fixed top-4 left-4 z-40 bg-blue-600 text-white p-3 rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
                aria-label="Toggle Menu"
            >
                <i className="fas fa-bars"></i>
            </button>

            {/* Main Content */}
            <main className="flex-1 lg:ml-72 min-h-screen flex flex-col transition-all duration-300">
                
                {/* Content Rendering */}
                {view.type === 'home' ? (
                    <>
                        <Hero />
                        <Stats />
                        
                        <div className="flex-1 fiber-pattern">
                            <section className="py-12 px-6">
                                <div className="max-w-6xl mx-auto">
                                    <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
                                        <div>
                                            <h2 className="text-3xl font-bold text-slate-800 mb-2">Departments</h2>
                                            <p className="text-slate-500">Access all department databases and dashboards</p>
                                        </div>
                                        <div className="hidden md:block">
                                            <div className="relative">
                                                <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"></i>
                                                <input 
                                                    type="text" 
                                                    placeholder="Search databases..." 
                                                    className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm w-64"
                                                    disabled
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="grid md:grid-cols-2 gap-8">
                                        {COMPANY_DATA.departments.map(dept => (
                                            <DepartmentCard 
                                                key={dept.id} 
                                                department={dept} 
                                                onSectionClick={handleNavigate}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </section>
                            
                            {/* Infrastructure Overview Info Strip */}
                            <section className="py-16 px-6 bg-gradient-to-r from-slate-900 to-slate-800 text-white mt-12">
                                <div className="max-w-6xl mx-auto">
                                    <h2 className="text-2xl font-bold mb-10 text-center">FTTH Infrastructure Overview</h2>
                                    <div className="grid md:grid-cols-4 gap-6">
                                        <div className="text-center p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/5 hover:bg-white/10 transition-colors">
                                            <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
                                                <i className="fas fa-network-wired text-3xl text-blue-400"></i>
                                            </div>
                                            <h3 className="font-semibold mb-2 text-lg">Fiber Deployment</h3>
                                            <p className="text-sm text-slate-400 leading-relaxed">Complete fiber network infrastructure management and tracking</p>
                                        </div>
                                        <div className="text-center p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/5 hover:bg-white/10 transition-colors">
                                            <div className="w-16 h-16 rounded-full bg-orange-500/20 flex items-center justify-center mx-auto mb-4">
                                                <i className="fas fa-wifi text-3xl text-orange-400"></i>
                                            </div>
                                            <h3 className="font-semibold mb-2 text-lg">Wireless Solutions</h3>
                                            <p className="text-sm text-slate-400 leading-relaxed">Enterprise level wireless connectivity and maintenance services</p>
                                        </div>
                                        <div className="text-center p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/5 hover:bg-white/10 transition-colors">
                                            <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                                                <i className="fas fa-tools text-3xl text-green-400"></i>
                                            </div>
                                            <h3 className="font-semibold mb-2 text-lg">Installation</h3>
                                            <p className="text-sm text-slate-400 leading-relaxed">End-to-end user installation, troubleshooting and maintenance tracking</p>
                                        </div>
                                        <div className="text-center p-6 bg-white/5 rounded-2xl backdrop-blur-sm border border-white/5 hover:bg-white/10 transition-colors">
                                            <div className="w-16 h-16 rounded-full bg-yellow-500/20 flex items-center justify-center mx-auto mb-4">
                                                <i className="fas fa-hard-hat text-3xl text-yellow-400"></i>
                                            </div>
                                            <h3 className="font-semibold mb-2 text-lg">Civil Works</h3>
                                            <p className="text-sm text-slate-400 leading-relaxed">Management of Drilling, OSP, QC and external plant operations</p>
                                        </div>
                                    </div>
                                </div>
                            </section>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 bg-white">
                        <section className="py-12 px-6 max-w-6xl mx-auto min-h-[60vh]">
                            {currentDepartment && currentSection && (
                                <SectionDetail 
                                    department={currentDepartment}
                                    section={currentSection}
                                    onBack={() => setView({ type: 'home' })}
                                />
                            )}
                        </section>
                    </div>
                )}
                
                <Footer />
            </main>
        </div>
    );
};

export default App;
