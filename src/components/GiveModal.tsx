import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, CreditCard } from 'lucide-react';
import { givingLinks } from '../config/giving';

interface GiveModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const GiveModal: React.FC<GiveModalProps> = ({ isOpen, onClose }) => {
    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
                    >
                        {/* Modal Container */}
                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="give-modal-title"
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative"
                        >
                            {/* Header */}
                            <div className="bg-brand-black p-6 text-center relative">
                                <button
                                    type="button"
                                    aria-label="Close Give Online dialog"
                                    onClick={onClose}
                                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                                >
                                    <X size={24} />
                                </button>
                                <h2 id="give-modal-title" className="text-2xl font-bold text-white mb-2 uppercase tracking-wide">
                                    Give Online
                                </h2>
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
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default GiveModal;
