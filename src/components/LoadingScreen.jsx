import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logoImg from '../assets/images/image.png';

const LoadingDots = () => {
    return (
        <div className="flex justify-center space-x-2 mt-6">
            {[0, 1, 2].map((i) => (
                <div
                    key={i}
                    className="w-2 h-2 bg-[#000000] rounded-full"
                    style={{
                        animation: `bounce 1s infinite ${i * 200}ms`,
                        opacity: 0.7
                    }}
                />
            ))}
            <style>{`
                @keyframes bounce {
                    0%, 100% {
                        transform: translateY(0);
                    }
                    50% {
                        transform: translateY(-10px);
                    }
                }
            `}</style>
        </div>
    );
};

const LoadingScreen = ({ onLoadingComplete }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        if (!isLoading && !isExiting) {
            const timer = setTimeout(() => {
                if (onLoadingComplete) onLoadingComplete();
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [isLoading, isExiting, onLoadingComplete]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsExiting(true);
            setTimeout(() => setIsLoading(false), 800);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{
                        opacity: 0,
                        transition: {
                            duration: 0.8,
                            ease: [0.6, -0.05, 0.01, 0.99]
                        }
                    }}
                    className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white"
                >
                    <motion.div
                        animate={{
                            scale: isExiting ? [1, 0.9, 1.1, 0] : 1,
                            opacity: isExiting ? 0 : 1
                        }}
                        transition={{
                            duration: 0.8,
                            ease: [0.6, -0.05, 0.01, 0.99]
                        }}
                        className="flex flex-col items-center justify-center w-full h-full"
                    >
                        <div className="bg-white rounded-2xl p-4 border-2 border-gray-200 flex flex-col items-center">
                            <motion.img
                                src={logoImg}
                                alt="Logo"
                                className="w-20 h-20 object-contain"
                                animate={{
                                    rotate: isExiting ? [0, -10, 10, -360] : 0
                                }}
                                transition={{
                                    duration: 0.8,
                                    ease: "easeInOut"
                                }}
                            />
                        </div>
                        <LoadingDots />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default LoadingScreen;