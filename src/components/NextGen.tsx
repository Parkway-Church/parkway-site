import React from 'react';
import { Link } from 'react-router-dom';

const NextGen: React.FC = () => {
    return (
        <section className="bg-white py-20 px-4">
            <div className="container mx-auto">
                <h2 className="text-center text-3xl font-bold uppercase tracking-widest mb-16 text-brand-black">
                    Our Next Generation
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Journey Kids */}
                    <div className="flex flex-col items-center text-center">
                        <div className="w-full h-80 overflow-hidden mb-6 relative group">
                            <img
                                src="/images/kids-fun-with-paint.webp"
                                alt="Journey Kids"
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <h3 className="text-2xl font-bold uppercase mb-4">Journey Kids</h3>
                        <p className="text-gray-600 mb-2 max-w-md">
                            Journey Kids is a safe and engaging space for your children to connect with Jesus.
                        </p>
                        <p className="text-gray-500 text-sm mb-6 max-w-md">
                            Each Sunday around 10:30 am our elementary students are joyfully dismissed to their Sunday school classes while parents stay in service for the message, with nursery and preschool care available.
                        </p>
                        <Link to="/kids" className="bg-brand-black text-white px-6 py-2 uppercase font-bold text-sm tracking-wider hover:bg-gray-800 transition-colors inline-block">
                            Find Out More
                        </Link>
                    </div>

                    {/* The Park Youth */}
                    <div className="flex flex-col items-center text-center">
                        <div className="w-full h-80 overflow-hidden mb-6 relative group">
                            <img
                                src="/images/park_youth/sticker_bomb_bg.webp"
                                alt="The Park Youth"
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                        <h3 className="text-2xl font-bold uppercase mb-4">The Park Youth</h3>
                        <p className="text-gray-600 mb-2 max-w-md">
                            The Park Youth meet every Sunday at 11:30 AM to worship, learn, and impact their community for Jesus.
                        </p>
                        <p className="text-gray-500 text-sm mb-6 max-w-md">
                            They leave equipped to make a lasting difference in their schools, families, and friendships.
                        </p>
                        <Link to="/youth" className="bg-brand-black text-white px-6 py-2 uppercase font-bold text-sm tracking-wider hover:bg-gray-800 transition-colors inline-block">
                            Find Out More
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NextGen;
