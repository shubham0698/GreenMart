import React, { useState, useEffect, useMemo } from 'react';

// --- Database (Mock) ---
const productData = [
    { id: 1, name: 'Organic Carrots', price: 2.99, unit: 'lb', image: 'https://placehold.co/400x400/f97316/ffffff?text=Carrots' },
    { id: 2, name: 'Fresh Broccoli', price: 1.99, unit: 'head', image: 'https://placehold.co/400x400/16a34a/ffffff?text=Broccoli' },
    { id: 3, name: 'Ripe Tomatoes', price: 3.49, unit: 'lb', image: 'https://placehold.co/400x400/dc2626/ffffff?text=Tomatoes' },
    { id: 4, name: 'Crisp Lettuce', price: 2.29, unit: 'head', image: 'https://placehold.co/400x400/84cc16/ffffff?text=Lettuce' },
    { id: 5, name: 'Sweet Peppers', price: 4.99, unit: 'lb', image: 'https://placehold.co/400x400/facc15/ffffff?text=Peppers' },
    { id: 6, name: 'Organic Spinach', price: 3.99, unit: 'bag', image: 'https://placehold.co/400x400/15803d/ffffff?text=Spinach' },
    { id: 7, name: 'Red Onions', price: 1.79, unit: 'lb', image: 'https://placehold.co/400x400/a21caf/ffffff?text=Onions' },
    { id: 8, name: 'Fresh Garlic', price: 0.99, unit: 'head', image: 'https://placehold.co/400x400/e5e5e5/000000?text=Garlic' },
];

// --- SVG Icons ---
const CartIcon = () => (
    <svg className="w-7 h-7" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
);

const MenuIcon = () => (
    <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
);

const CloseIcon = () => (
    <svg className="w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const PlusIcon = () => (
    <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
);

const MinusIcon = () => (
    <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 12H6" />
    </svg>
);

const TrashIcon = () => (
    <svg className="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12.124 0c.342.052.682.107 1.022.166m-1.022-.165L4.772 5.79m14.456 0l-2.083 2.083m0 0L12 5.79m-3.21 2.083l-2.083-2.083" />
    </svg>
);

const EmptyCartIcon = () => (
    <svg className="w-16 h-16 mx-auto text-gray-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
    </svg>
);

const CheckCircleIcon = () => (
    <svg className="w-16 h-16 mx-auto text-green-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

// --- Components ---

const Header = ({ cartItemCount, onCartClick, onMenuToggle, isMobileMenuOpen }) => (
    <header className="bg-white shadow-md sticky top-0 z-40">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <a href="#" className="text-3xl font-bold text-green-700">
                GreenMart
            </a>
            
            <div className="hidden md:flex items-center space-x-6">
                <a href="#" className="text-gray-600 hover:text-green-700 font-medium">Home</a>
                <a href="#products" className="text-gray-600 hover:text-green-700 font-medium">Shop</a>
                <a href="#" className="text-gray-600 hover:text-green-700 font-medium">About Us</a>
                <a href="#contact" className="text-gray-600 hover:text-green-700 font-medium">Contact</a>
            </div>

            <div className="flex items-center">
                <button onClick={onCartClick} className="relative text-gray-600 hover:text-green-700" aria-label="Open cart">
                    <CartIcon />
                    {cartItemCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                            {cartItemCount}
                        </span>
                    )}
                </button>
                <button onClick={onMenuToggle} className="md:hidden ml-4 text-gray-600 hover:text-green-700" aria-label="Open mobile menu">
                    {isMobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
                </button>
            </div>
        </nav>
        
        <MobileMenu isOpen={isMobileMenuOpen} />
    </header>
);

const MobileMenu = ({ isOpen }) => (
    <div className={`md:hidden ${isOpen ? 'block' : 'hidden'} bg-white shadow-lg`}>
        <a href="#" className="block px-4 py-3 text-gray-600 hover:text-green-700 hover:bg-gray-100 font-medium">Home</a>
        <a href="#products" className="block px-4 py-3 text-gray-600 hover:text-green-700 hover:bg-gray-100 font-medium">Shop</a>
        <a href="#" className="block px-4 py-3 text-gray-600 hover:text-green-700 hover:bg-gray-100 font-medium">About Us</a>
        <a href="#contact" className="block px-4 py-3 text-gray-600 hover:text-green-700 hover:bg-gray-100 font-medium">Contact</a>
    </div>
);

const Hero = () => (
    <section className="bg-green-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid md:grid-cols-2 gap-8 items-center">
            <div className="text-center md:text-left">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-green-900 leading-tight">
                    Fresh. Organic.
                    <span className="block">Right to your door.</span>
                </h1>
                <p className="mt-6 text-lg text-green-800 max-w-lg mx-auto md:mx-0">
                    Experience the taste of nature with GreenMart. We deliver the freshest, locally-sourced organic vegetables directly to your kitchen.
                </p>
                <a href="#products" className="mt-8 inline-block bg-green-600 text-white text-lg font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-green-700 transition duration-300">
                    Shop Now
                </a>
            </div>
            <div className="hidden md:block">
                <img src="https://placehold.co/600x400/86EFAC/14532D?text=Fresh+Vegetables" alt="Assortment of fresh vegetables" className="rounded-lg shadow-xl" />
            </div>
        </div>
    </section>
);

const ProductCard = ({ product, onAddToCart }) => (
    <div className="product-card bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg hover:scale-[1.02]">
        <img src={product.image} alt={product.name} className="w-full h-48 object-cover" onError={(e) => e.target.src='https://placehold.co/400x400/cccccc/999999?text=Image+N/A'} />
        <div className="p-4 flex flex-col flex-grow">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{product.name}</h3>
            <p className="text-gray-700 font-bold text-xl mb-3">
                ${product.price.toFixed(2)}
                <span className="text-sm font-normal text-gray-500"> / {product.unit}</span>
            </p>
            <button 
                onClick={() => onAddToCart(product.id)}
                className="mt-auto w-full bg-green-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-green-700 transition duration-300 flex items-center justify-center space-x-2"
            >
                <PlusIcon />
                <span>Add to Cart</span>
            </button>
        </div>
    </div>
);

const ProductGrid = ({ products, onAddToCart }) => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 500); // Simulate loading
        return () => clearTimeout(timer);
    }, []);

    return (
        <section id="products" className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                Our Freshest Picks
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {isLoading ? (
                    Array.from({ length: 4 }).map((_, index) => (
                        <div key={index} className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden animate-pulse">
                            <div className="w-full h-48 bg-gray-300"></div>
                            <div className="p-4">
                                <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
                                <div className="h-4 bg-gray-300 rounded w-1/4 mb-4"></div>
                                <div className="h-10 bg-gray-300 rounded-lg w-full"></div>
                            </div>
                        </div>
                    ))
                ) : (
                    products.map(product => (
                        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
                    ))
                )}
            </div>
        </section>
    );
};

const FeatureSection = () => (
    <section className="bg-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="p-6">
                    <svg className="w-12 h-12 text-green-600 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.636V6.75c0-1.094-.787-2.036-1.872-2.18-2.087-.277-4.216-.42-6.378.42s-4.291-.143-6.378-.42C3.587 4.57 2.8 5.51 2.8 6.568v5.982c0 .59.267 1.154.75 1.636m16.5 0c.376 0 .74.025 1.1-.075V6.75c0-1.094-.787-2.036-1.872-2.18-2.087-.277-4.216-.42-6.378-.42s-4.291-.143-6.378-.42C3.587 4.57 2.8 5.51 2.8 6.568v5.982c0 .59.267 1.154.75 1.636m16.5 0v1.135c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-1.135" /></svg>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">100% Organic</h3>
                    <p className="text-gray-600">All our produce is certified organic, free from pesticides and GMOs.</p>
                </div>
                <div className="p-6">
                    <svg className="w-12 h-12 text-green-600 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-6 0V6a2.25 2.25 0 012.25-2.25h3.75a2.25 2.25 0 012.25 2.25v12.75m0 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h.008v.008h-.008v-.008z" /></svg>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Fast Delivery</h3>
                    <p className="text-gray-600">Get your fresh vegetables delivered to your doorstep, often on the same day.</p>
                </div>
                <div className="p-6">
                    <svg className="w-12 h-12 text-green-600 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" /></svg>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Locally Sourced</h3>
                    <p className="text-gray-600">We partner with local farms to bring you the freshest produce and support our community.</p>
                </div>
            </div>
        </div>
    </section>
);

const ContactSection = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => {
            setIsSubmitted(false);
            e.target.reset();
        }, 3000);
    };

    return (
        <section id="contact" className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                Get in Touch
            </h2>
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 bg-white p-8 md:p-12 rounded-lg shadow-lg border border-gray-200">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                        <input type="text" id="name" name="name" required className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500" placeholder="John Doe" />
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                        <input type="email" id="email" name="email" required className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500" placeholder="you@example.com" />
                    </div>
                    <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                        <input type="text" id="subject" name="subject" className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500" placeholder="How can we help?" />
                    </div>
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                        <textarea id="message" name="message" rows="5" required className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500" placeholder="Your message..."></textarea>
                    </div>
                    <div>
                        <button type="submit" className="w-full bg-green-600 text-white text-lg font-semibold py-3 px-8 rounded-lg shadow-lg hover:bg-green-700 transition duration-300">
                            Send Message
                        </button>
                    </div>
                    {isSubmitted && (
                        <p className="text-green-700 font-medium">Thanks for reaching out! We'll get back to you soon.</p>
                    )}
                </form>
                <div className="space-y-8">
                    <h3 className="text-2xl font-semibold text-gray-900">Contact Information</h3>
                    <p className="text-gray-600 text-lg">
                        Have a question or just want to say hi? We'd love to hear from you.
                    </p>
                    <div className="space-y-6">
                        <div className="flex items-start space-x-4">
                            <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                            <div>
                                <h4 className="font-semibold text-gray-800">Address</h4>
                                <p className="text-gray-600">123 Veggie Lane<br />Freshville, FL 12345, USA</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.219-.985-.608-1.35l-3.353-3.353a2.25 2.25 0 00-3.182 0l-.034.034a1.88 1.88 0 01-2.652 0l-.693-.693a1.88 1.88 0 010-2.652l.034-.034a2.25 2.25 0 000-3.182l-3.353-3.353A2.25 2.25 0 006.11 3H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                            <div>
                                <h4 className="font-semibold text-gray-800">Phone</h4>
                                <p className="text-gray-600">(123) 456-7890</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-4">
                            <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0l-7.5-4.615A2.25 2.25 0 013 6.993v-.243" /></svg>
                            <div>
                                <h4 className="font-semibold text-gray-800">Email</h4>
                                <p className="text-gray-600">hello@greenmart.com</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

const Footer = () => (
    <footer className="bg-gray-900 text-gray-400">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-2xl font-bold text-white mb-4">GreenMart</h3>
                    <p>Delivering freshness, one veggie at a time.</p>
                </div>
                <div>
                    <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
                    <ul>
                        <li className="mb-2"><a href="#" className="hover:text-green-400">Home</a></li>
                        <li className="mb-2"><a href="#products" className="hover:text-green-400">Shop</a></li>
                        <li className="mb-2"><a href="#" className="hover:text-green-400">About Us</a></li>
                        <li className="mb-2"><a href="#" className="hover:text-green-400">FAQs</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-semibold text-white mb-4">Customer Service</h4>
                    <ul>
                        <li className="mb-2"><a href="#" className="hover:text-green-400">Contact Us</a></li>
                        <li className="mb-2"><a href="#" className="hover:text-green-400">Shipping Policy</a></li>
                        <li className="mb-2"><a href="#" className="hover:text-green-400">Returns</a></li>
                        <li className="mb-2"><a href="#" className="hover:text-green-400">Privacy Policy</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-lg font-semibold text-white mb-4">Follow Us</h4>
                    <div className="flex space-x-4">
                        {/* Social media icons would go here */}
                    </div>
                </div>
            </div>
            <div className="border-t border-gray-800 mt-8 pt-8 text-center">
                <p>&copy; 2025 GreenMart. All rights reserved.</p>
            </div>
        </div>
    </footer>
);

const CartModal = ({ 
    isOpen, 
    onClose, 
    cart, 
    products, 
    onChangeQuantity, 
    onRemoveItem, 
    onClearCart,
    onCheckout
}) => {
    const [isCheckingOut, setIsCheckingOut] = useState(false);

    const cartItems = useMemo(() => {
        return Object.keys(cart).map(id => {
            const product = products.find(p => p.id == id);
            return { ...product, quantity: cart[id] };
        }).filter(item => item.id); // Filter out any potential undefined products
    }, [cart, products]);

    const subtotal = useMemo(() => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    }, [cartItems]);

    const handleCheckout = () => {
        setIsCheckingOut(true);
        onCheckout();
    };

    const handleNewOrder = () => {
        setIsCheckingOut(false);
        onClose();
    };
    
    const handleClose = () => {
        if (isCheckingOut) {
            setIsCheckingOut(false);
        }
        onClose();
    }

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={handleClose}>
            <div 
                className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4 sm:mx-0 max-h-[90vh] flex flex-col transition-all duration-300"
                onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
            >
                <div className="flex justify-between items-center p-5 border-b border-gray-200">
                    <h2 className="text-2xl font-semibold text-gray-900">
                        {isCheckingOut ? "Checkout" : "Your Cart"}
                    </h2>
                    <button onClick={handleClose} className="text-gray-400 hover:text-gray-600" aria-label="Close cart">
                        <CloseIcon />
                    </button>
                </div>

                {isCheckingOut ? (
                    <div className="p-6 text-center">
                        <CheckCircleIcon />
                        <h3 className="text-2xl font-semibold text-gray-900 mt-4">Thank You!</h3>
                        <p className="text-gray-600 mt-2">Your order has been placed successfully.</p>
                        <button 
                            onClick={handleNewOrder}
                            className="mt-6 w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition duration-300"
                        >
                            Start New Order
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="flex-grow p-6 overflow-y-auto">
                            {cartItems.length === 0 ? (
                                <div className="text-center text-gray-500 py-10">
                                    <EmptyCartIcon />
                                    <p className="mt-4 text-lg">Your cart is empty.</p>
                                </div>
                            ) : (
                                cartItems.map(item => (
                                    <div key={item.id} className="flex items-center justify-between py-4 border-b border-gray-200">
                                        <div className="flex items-center space-x-4">
                                            <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg border border-gray-200" />
                                            <div>
                                                <h4 className="font-semibold text-gray-800">{item.name}</h4>
                                                <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-3">
                                            <button onClick={() => onChangeQuantity(item.id, -1)} className="text-gray-600 hover:text-green-700 p-1" aria-label="Decrease quantity">
                                                <MinusIcon />
                                            </button>
                                            <span className="font-medium w-6 text-center">{item.quantity}</span>
                                            <button onClick={() => onChangeQuantity(item.id, 1)} className="text-gray-600 hover:text-green-700 p-1" aria-label="Increase quantity">
                                                <PlusIcon />
                                            </button>
                                            <button onClick={() => onRemoveItem(item.id)} className="text-red-500 hover:text-red-700 p-1" aria-label="Remove item">
                                                <TrashIcon />
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {cartItems.length > 0 && (
                            <div className="p-6 border-t border-gray-200 bg-gray-50 rounded-b-lg">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-lg font-medium text-gray-600">Subtotal:</span>
                                    <span className="text-2xl font-bold text-gray-900">${subtotal.toFixed(2)}</span>
                                </div>
                                <button 
                                    onClick={handleCheckout}
                                    className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold text-lg hover:bg-green-700 transition duration-300"
                                >
                                    Proceed to Checkout
                                </button>
                                <button 
                                    onClick={onClearCart}
                                    className="w-full text-center text-red-600 hover:text-red-800 mt-4 text-sm font-medium"
                                >
                                    Clear Cart
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

const Toast = ({ message, isVisible }) => (
    <div className={`fixed bottom-5 right-5 bg-gray-900 text-white py-3 px-5 rounded-lg shadow-lg transition-all duration-300 z-50 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
    }`}>
        {message}
    </div>
);


// --- Main App Component ---

function App() {
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState({}); // { productId: quantity }
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState('');
    const [isToastVisible, setIsToastVisible] = useState(false);

    // Fetch products (simulated)
    useEffect(() => {
        setProducts(productData);
    }, []);

    // --- Toast Logic ---
    const showToast = (message) => {
        setToastMessage(message);
        setIsToastVisible(true);
        setTimeout(() => {
            setIsToastVisible(false);
        }, 3000);
    };

    // --- Cart Logic ---
    const addToCart = (productId) => {
        setCart(prevCart => ({
            ...prevCart,
            [productId]: (prevCart[productId] || 0) + 1
        }));
        const product = products.find(p => p.id === productId);
        showToast(`${product.name} added to cart!`);
    };

    const changeQuantity = (productId, change) => {
        setCart(prevCart => {
            const newCart = { ...prevCart };
            const newQuantity = (newCart[productId] || 0) + change;
            if (newQuantity <= 0) {
                delete newCart[productId];
            } else {
                newCart[productId] = newQuantity;
            }
            return newCart;
        });
    };

    const removeItem = (productId) => {
        setCart(prevCart => {
            const newCart = { ...prevCart };
            delete newCart[productId];
            return newCart;
        });
    };

    const clearCart = () => {
        setCart({});
    };
    
    const handleCheckout = () => {
        clearCart();
        // The modal will show the success message
    };

    const cartItemCount = useMemo(() => {
        return Object.values(cart).reduce((total, quantity) => total + quantity, 0);
    }, [cart]);

    return (
        <div className="bg-gray-50 text-gray-800">
            <Header 
                cartItemCount={cartItemCount}
                onCartClick={() => setIsCartOpen(true)}
                onMenuToggle={() => setIsMobileMenuOpen(prev => !prev)}
                isMobileMenuOpen={isMobileMenuOpen}
            />
            
            <main>
                <Hero />
                <ProductGrid products={products} onAddToCart={addToCart} />
                <FeatureSection />
                <ContactSection />
            </main>
            
            <Footer />
            
            <CartModal 
                isOpen={isCartOpen}
                onClose={() => setIsCartOpen(false)}
                cart={cart}
                products={products}
                onChangeQuantity={changeQuantity}
                onRemoveItem={removeItem}
                onClearCart={clearCart}
                onCheckout={handleCheckout}
            />
            
            <Toast message={toastMessage} isVisible={isToastVisible} />
        </div>
    );
}

export default App;
