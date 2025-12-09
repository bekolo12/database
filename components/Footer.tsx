import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-900 text-white py-12 px-6 mt-auto">
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-4 gap-8 mb-12">
                     <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <img 
                                src="https://media.licdn.com/dms/image/v2/C4D0BAQGxApknM8O3Vg/company-logo_200_200/company-logo_200_200/0/1630525227090" 
                                alt="Agile Logo" 
                                className="w-10 h-10 rounded-lg bg-white p-1 object-contain"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Agile&background=fff&color=0066CC&size=40';
                                }}
                            />
                            <div>
                                <div className="font-bold text-lg">Agile Solutions</div>
                                <div className="text-xs text-slate-400">FTTH Database Management</div>
                            </div>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
                            Empowering fiber network operations with centralized data management and real-time analytics for superior connectivity services.
                        </p>
                    </div>
                    
                    <div>
                        <h4 className="font-bold mb-4 text-slate-200">System</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Dashboard</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Documentation</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Support</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Status</a></li>
                        </ul>
                    </div>
                    
                    <div>
                        <h4 className="font-bold mb-4 text-slate-200">Legal</h4>
                        <ul className="space-y-2 text-sm text-slate-400">
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-blue-400 transition-colors">Security</a></li>
                        </ul>
                    </div>
                </div>
                
                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                    <div>
                        &copy; {new Date().getFullYear()} Agile Solutions. All rights reserved.
                    </div>
                    <div className="flex gap-4">
                        <i className="fab fa-linkedin hover:text-white cursor-pointer transition-colors text-lg"></i>
                        <i className="fab fa-twitter hover:text-white cursor-pointer transition-colors text-lg"></i>
                        <i className="fab fa-github hover:text-white cursor-pointer transition-colors text-lg"></i>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
