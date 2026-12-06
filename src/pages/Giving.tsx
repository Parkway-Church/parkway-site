import React from 'react';
import { motion } from 'framer-motion';
import { Heart, CreditCard } from 'lucide-react';
import { givingLinks } from '../config/giving';

const Giving: React.FC = () => {
    return (
        <div className="min-h-screen bg-brand-black/95 flex items-center justify-center p-4 pt-20">
            <motion.div
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative"
            >
                {/* Header */}
                <div className="bg-brand-black p-6 text-center relative">
                    <h1 className="text-2xl font-bold text-white mb-2 uppercase tracking-wide">
                        Give Online
                    </h1>
                    <p className="text-gray-300 text-sm">
                        Thank you for your generosity and support.
                    </p>
                </div>

                {/* Body */}
                <div className="p-8 space-y-4">
                    <a
                        href={givingLinks.paypal}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-full py-4 px-6 bg-[#0070BA] hover:bg-[#005ea6] text-white rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] shadow-lg group"
                    >
                        <Heart className="mr-3 group-hover:animate-pulse" size={24} />
                        Give via PayPal
                    </a>

                    <div className="text-center text-gray-400 text-sm font-medium my-2">- OR -</div>

                    <a
                        href={givingLinks.vanco}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-full py-4 px-6 bg-brand-red hover:bg-sky-600 text-white rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] shadow-lg group"
                    >
                        <CreditCard className="mr-3" size={24} />
                        Give via Vanco
                    </a>
                </div>

                {/* Footer */}
                <div className="bg-gray-50 p-4 text-center border-t border-gray-100">
                    <p className="text-xs text-gray-500">
                        Secure payment processing provided by PayPal and Vanco.
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Giving;
