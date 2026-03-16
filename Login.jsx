import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from './Navbar';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await axios.post('/api/account/login', formData);
            localStorage.setItem('token', res.data.token);
            navigate('/');
        } catch (err) {
            setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen font-sans text-right selection:bg-emerald-200/50 transition-colors duration-300" dir="rtl">
            
            {/* --- أنيميشن فخمة --- */}
            <style>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(40px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes slowZoom {
                    0% { transform: scale(1); }
                    100% { transform: scale(1.15); }
                }
                @keyframes floatGlow {
                    0%, 100% { opacity: 0.2; transform: scale(1); }
                    50% { opacity: 0.4; transform: scale(1.1); }
                }
                @keyframes shimmer {
                    0% { transform: translateX(-100%) skewX(-12deg); }
                    100% { transform: translateX(200%) skewX(-12deg); }
                }
                .animate-fade-in-up { 
                    opacity: 0; 
                    animation: fadeInUp 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards; 
                }
                .animate-slow-zoom { 
                    animation: slowZoom 30s infinite alternate ease-in-out; 
                }
                .animate-glow {
                    animation: floatGlow 6s infinite ease-in-out;
                }
                
                .delay-100 { animation-delay: 0.1s; }
                .delay-200 { animation-delay: 0.2s; }
                .delay-300 { animation-delay: 0.3s; }
                .delay-400 { animation-delay: 0.4s; }
                .delay-500 { animation-delay: 0.5s; }
            `}</style>

            {/* --- الخلفية (دمج صورة الحصان مع روح الـ Emerald) --- */}
            <div className="fixed inset-0 z-0 bg-[#060907] overflow-hidden">
                <img 
                    src="/register-horse.png" 
                    alt="Background" 
                    className="w-full h-full object-cover object-center opacity-50 animate-slow-zoom" 
                />
                {/* تدرج لوني عميق يميل للأخضر الزمردي الداكن جداً */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-[#041a14]/80 to-black/95 backdrop-blur-[1px]"></div>
                
                {/* توهج زمردي خلف الكارت */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] animate-glow pointer-events-none"></div>
            </div>

            <div className="relative z-10 flex flex-col min-h-screen">
                <Navbar />

                <main className="flex-1 container mx-auto px-4 py-12 flex items-center justify-center">
                    
                    {/* --- الكارت الزجاجي (تم تعديل الألوان للكريمي والزمردي) --- */}
                    <div className="w-full max-w-[480px] bg-[#FAF9F6]/95 dark:bg-gray-900/90 backdrop-blur-xl p-10 sm:p-12 rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-emerald-100/30 dark:border-white/5 transition-colors duration-300 animate-fade-in-up">
                        
                        <div className="text-center mb-10 animate-fade-in-up delay-100">
                            {/* أيقونة زمردية */}
                            <div className="w-16 h-16 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 rounded-2xl flex items-center justify-center mx-auto mb-5 text-2xl shadow-sm border border-emerald-100 dark:border-emerald-800/30 transform rotate-3 hover:rotate-0 transition-all duration-300">
                                <i className="fas fa-sign-in-alt"></i>
                            </div>
                            <h1 className="text-3xl font-black text-gray-900 dark:text-white mb-2 tracking-tight">تسجيل الدخول</h1>
                            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">مرحباً بك مجدداً في منصة الخيل العربية</p>
                        </div>

                        {error && (
                            <div className="bg-red-50/80 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 text-red-600 dark:text-red-400 p-4 rounded-2xl mb-6 text-sm font-bold flex items-center animate-fade-in-up">
                                <i className="fas fa-exclamation-circle ml-3 text-lg"></i>
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            
                            {/* حقل الإيميل */}
                            <div className="space-y-2 animate-fade-in-up delay-200 group">
                                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 block mr-1 transition-colors group-focus-within:text-emerald-700 dark:group-focus-within:text-emerald-400">
                                    البريد الإلكتروني
                                </label>
                                <div className="relative text-gray-400 dark:text-gray-500 focus-within:text-emerald-600 dark:focus-within:text-emerald-400 transition-colors">
                                    <span className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                                        <i className="far fa-envelope text-lg"></i>
                                    </span>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="name@example.com"
                                        className="w-full bg-white dark:bg-black/40 border border-gray-200 dark:border-gray-800 focus:border-emerald-500 dark:focus:border-emerald-500 focus:bg-white dark:focus:bg-gray-900 p-4 pr-14 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all duration-300 text-gray-900 dark:text-white font-medium placeholder-gray-400/70"
                                        onChange={handleChange}
                                        required
                                        dir="ltr"
                                    />
                                </div>
                            </div>

                            {/* حقل الباسورد */}
                            <div className="space-y-2 animate-fade-in-up delay-300 group">
                                <label className="text-sm font-bold text-gray-700 dark:text-gray-300 block mr-1 flex justify-between transition-colors group-focus-within:text-emerald-700 dark:group-focus-within:text-emerald-400">
                                    <span>كلمة المرور</span>
                                    <Link to="/forgot-password" size="sm" className="text-xs text-emerald-700 dark:text-emerald-400 font-bold cursor-pointer hover:text-emerald-900 dark:hover:text-emerald-300 transition-colors">
                                        نسيت كلمة المرور؟
                                    </Link>
                                </label>
                                <div className="relative text-gray-400 dark:text-gray-500 focus-within:text-emerald-600 dark:focus-within:text-emerald-400 transition-colors">
                                    <span className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                                        <i className="fas fa-lock text-lg"></i>
                                    </span>
                                    <input
                                        type="password"
                                        name="password"
                                        placeholder="••••••••"
                                        className="w-full bg-white dark:bg-black/40 border border-gray-200 dark:border-gray-800 focus:border-emerald-500 dark:focus:border-emerald-500 focus:bg-white dark:focus:bg-gray-900 p-4 pr-14 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all duration-300 text-gray-900 dark:text-white font-medium tracking-widest placeholder:tracking-normal placeholder-gray-400/70"
                                        onChange={handleChange}
                                        required
                                        dir="ltr"
                                    />
                                </div>
                            </div>

                            {/* زر الدخول الزمردي الفخم */}
                            <div className="animate-fade-in-up delay-400 pt-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full relative overflow-hidden bg-emerald-800 hover:bg-emerald-900 text-white p-4 rounded-2xl font-black text-lg shadow-lg shadow-emerald-900/20 hover:shadow-xl hover:-translate-y-1 active:translate-y-0 transition-all duration-300 flex items-center justify-center space-x-reverse space-x-3 group disabled:opacity-70 disabled:pointer-events-none"
                                >
                                    {/* لمعة الـ Shimmer */}
                                    <div className="absolute inset-0 -translate-x-full bg-white/10 skew-x-12 group-hover:animate-[shimmer_1.5s_infinite]"></div>
                                    
                                    {loading ? (
                                        <i className="fas fa-circle-notch fa-spin text-xl relative z-10"></i>
                                    ) : (
                                        <>
                                            <span className="relative z-10">دخول</span>
                                            <i className="fas fa-arrow-left relative z-10 group-hover:-translate-x-1 transition-transform"></i>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>

                        <p className="text-center mt-8 text-sm text-gray-500 dark:text-gray-400 font-medium animate-fade-in-up delay-500">
                            ليس لديك حساب؟ 
                            <Link to="/register" className="text-emerald-700 dark:text-emerald-400 font-black underline decoration-2 decoration-transparent hover:decoration-emerald-700 dark:hover:decoration-emerald-400 transition-all duration-300 ml-1">
                                إنشاء حساب جديد
                            </Link>
                        </p>
                    </div>

                </main>
            </div>
        </div>
    );
};

export default Login;