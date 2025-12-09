import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="hero-bg text-white py-20 px-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="max-w-6xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row items-center gap-6 mb-8 text-center md:text-left">
                    <img 
                        src="https://media.licdn.com/dms/image/v2/C4D0BAQGxApknM8O3Vg/company-logo_200_200/company-logo_200_200/0/1630525227090" 
                        alt="Agile Logo" 
                        className="w-20 h-20 rounded-xl bg-white p-2 object-contain shadow-lg"
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Agile&background=fff&color=0066CC&size=80';
                        }}
                    />
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-2">Agile Solutions</h1>
                        <p className="text-blue-100 text-lg">FTTH Company Database Management System</p>
                    </div>
                </div>
                
                <p className="text-lg md:text-xl text-blue-50 max-w-3xl mb-10 text-center md:text-left leading-relaxed">
                    Comprehensive Database Solution for Fiber to the Home Operations - Managing Enterprise, Consumer, and Fiber Deployment departments with real-time analytics.
                </p>
                
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                    <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10 hover:bg-white/20 transition-colors">
                        <i className="fas fa-building text-orange-400"></i>
                        <span className="font-medium">6 Departments</span>
                    </div>
                    <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10 hover:bg-white/20 transition-colors">
                        <i className="fas fa-database text-green-400"></i>
                        <span className="font-medium">Multiple Databases</span>
                    </div>
                    <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10 hover:bg-white/20 transition-colors">
                        <i className="fas fa-chart-line text-yellow-400"></i>
                        <span className="font-medium">Active Dashboards</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
