import { useState } from 'react';
import Lottie from 'lottie-react';

export default function ContactForm() {
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        phone: ''
    });

    // Lottie animation data for success checkmark
    const successAnimation = {
        "v": "5.5.7",
        "meta": { "g": "LottieFiles AE 0.1.20", "a": "", "k": "", "d": "", "tc": "" },
        "fr": 60,
        "ip": 0,
        "op": 120,
        "w": 400,
        "h": 400,
        "nm": "success",
        "ddd": 0,
        "assets": [],
        "layers": [
            {
                "ddd": 0,
                "ind": 1,
                "ty": 4,
                "nm": "check",
                "sr": 1,
                "ks": {
                    "o": { "a": 0, "k": 100, "ix": 11 },
                    "r": { "a": 0, "k": 0, "ix": 10 },
                    "p": { "a": 0, "k": [200, 200, 0], "ix": 2 },
                    "a": { "a": 0, "k": [0, 0, 0], "ix": 1 },
                    "s": { "a": 0, "k": [100, 100, 100], "ix": 6 }
                },
                "ao": 0,
                "shapes": [
                    {
                        "ty": "gr",
                        "it": [
                            {
                                "ind": 0,
                                "ty": "sh",
                                "ix": 1,
                                "ks": {
                                    "a": 1,
                                    "k": [
                                        {
                                            "i": { "x": 0.833, "y": 0.833 },
                                            "o": { "x": 0.167, "y": 0.167 },
                                            "t": 10,
                                            "s": [{ "i": [[0, 0], [0, 0], [0, 0]], "o": [[0, 0], [0, 0], [0, 0]], "v": [[-67, -8], [-67, -8], [-67, -8]], "c": false }]
                                        },
                                        {
                                            "t": 35,
                                            "s": [{ "i": [[0, 0], [0, 0], [0, 0]], "o": [[0, 0], [0, 0], [0, 0]], "v": [[-67, -8], [-22, 37], [67, -51]], "c": false }]
                                        }
                                    ],
                                    "ix": 2
                                },
                                "nm": "Path 1",
                                "mn": "ADBE Vector Shape - Group",
                                "hd": false
                            },
                            {
                                "ty": "st",
                                "c": { "a": 0, "k": [0.259, 0.827, 0.576, 1], "ix": 3 },
                                "o": { "a": 0, "k": 100, "ix": 4 },
                                "w": { "a": 0, "k": 16, "ix": 5 },
                                "lc": 2,
                                "lj": 2,
                                "bm": 0,
                                "nm": "Stroke 1",
                                "mn": "ADBE Vector Graphic - Stroke",
                                "hd": false
                            },
                            {
                                "ty": "tr",
                                "p": { "a": 0, "k": [0, 0], "ix": 2 },
                                "a": { "a": 0, "k": [0, 0], "ix": 1 },
                                "s": { "a": 0, "k": [100, 100], "ix": 3 },
                                "r": { "a": 0, "k": 0, "ix": 6 },
                                "o": { "a": 0, "k": 100, "ix": 7 },
                                "sk": { "a": 0, "k": 0, "ix": 4 },
                                "sa": { "a": 0, "k": 0, "ix": 5 },
                                "nm": "Transform"
                            }
                        ],
                        "nm": "check",
                        "np": 2,
                        "cix": 2,
                        "bm": 0,
                        "ix": 1,
                        "mn": "ADBE Vector Group",
                        "hd": false
                    }
                ],
                "ip": 10,
                "op": 120,
                "st": 10,
                "bm": 0
            },
            {
                "ddd": 0,
                "ind": 2,
                "ty": 4,
                "nm": "circle",
                "sr": 1,
                "ks": {
                    "o": { "a": 0, "k": 100, "ix": 11 },
                    "r": { "a": 0, "k": 0, "ix": 10 },
                    "p": { "a": 0, "k": [200, 200, 0], "ix": 2 },
                    "a": { "a": 0, "k": [0, 0, 0], "ix": 1 },
                    "s": {
                        "a": 1,
                        "k": [
                            {
                                "i": { "x": [0.833, 0.833, 0.833], "y": [0.833, 0.833, 0.833] },
                                "o": { "x": [0.167, 0.167, 0.167], "y": [0.167, 0.167, 0.167] },
                                "t": 0,
                                "s": [0, 0, 100]
                            },
                            { "t": 25, "s": [100, 100, 100] }
                        ],
                        "ix": 6
                    }
                },
                "ao": 0,
                "shapes": [
                    {
                        "ty": "gr",
                        "it": [
                            {
                                "d": 1,
                                "ty": "el",
                                "s": { "a": 0, "k": [200, 200], "ix": 2 },
                                "p": { "a": 0, "k": [0, 0], "ix": 3 },
                                "nm": "Ellipse Path 1",
                                "mn": "ADBE Vector Shape - Ellipse",
                                "hd": false
                            },
                            {
                                "ty": "fl",
                                "c": { "a": 0, "k": [0.259, 0.827, 0.576, 1], "ix": 4 },
                                "o": { "a": 0, "k": 20, "ix": 5 },
                                "r": 1,
                                "bm": 0,
                                "nm": "Fill 1",
                                "mn": "ADBE Vector Graphic - Fill",
                                "hd": false
                            },
                            {
                                "ty": "st",
                                "c": { "a": 0, "k": [0.259, 0.827, 0.576, 1], "ix": 3 },
                                "o": { "a": 0, "k": 100, "ix": 4 },
                                "w": { "a": 0, "k": 8, "ix": 5 },
                                "lc": 1,
                                "lj": 1,
                                "ml": 4,
                                "bm": 0,
                                "nm": "Stroke 1",
                                "mn": "ADBE Vector Graphic - Stroke",
                                "hd": false
                            },
                            {
                                "ty": "tr",
                                "p": { "a": 0, "k": [0, 0], "ix": 2 },
                                "a": { "a": 0, "k": [0, 0], "ix": 1 },
                                "s": { "a": 0, "k": [100, 100], "ix": 3 },
                                "r": { "a": 0, "k": 0, "ix": 6 },
                                "o": { "a": 0, "k": 100, "ix": 7 },
                                "sk": { "a": 0, "k": 0, "ix": 4 },
                                "sa": { "a": 0, "k": 0, "ix": 5 },
                                "nm": "Transform"
                            }
                        ],
                        "nm": "Ellipse 1",
                        "np": 3,
                        "cix": 2,
                        "bm": 0,
                        "ix": 1,
                        "mn": "ADBE Vector Group",
                        "hd": false
                    }
                ],
                "ip": 0,
                "op": 120,
                "st": 0,
                "bm": 0
            }
        ],
        "markers": []
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Here you would normally send the data to your backend
        console.log('Форма отправлена:', formData);
        setShowModal(true);
        // Reset form
        setFormData({ name: '', phone: '' });
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };
    return (
        <section className="relative py-20 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 w-full h-full">
                <img
                    src="https://1million.kz/storage/app/uploads/public/65b/cb5/610/65bcb561054ff346202938.jpg"
                    alt="Background"
                    className="absolute inset-0 w-full h-full object-cover"
                />
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/60"></div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 uppercase tracking-wider font-['Prata']">
                        ОБРАТНЫЙ ЗВОНОК
                    </h2>
                    <div className="w-20 h-1 bg-white mx-auto mb-8"></div>

                    <p className="text-white text-lg md:text-xl mb-12 tracking-wide">
                        ЗАПОЛНИТЕ ПОЛЯ И НАШ КОНСУЛЬТАНТ СВЯЖЕТСЯ С ВАМИ В БЛИЖАЙШЕЕ ВРЕМЯ
                    </p>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-center justify-center mb-8">
                        <input
                            type="text"
                            name="name"
                            placeholder="ВАШЕ ИМЯ"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className="w-full md:w-64 px-6 py-3 rounded-full bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                        />
                        <input
                            type="tel"
                            name="phone"
                            placeholder="ВАШ ТЕЛЕФОН"
                            value={formData.phone}
                            onChange={handleInputChange}
                            required
                            className="w-full md:w-64 px-6 py-3 rounded-full bg-white text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                        />
                        <button
                            type="submit"
                            className="w-full md:w-auto bg-orange-600 hover:bg-orange-700 text-white px-12 py-3 rounded-full font-bold uppercase transition-all duration-200 shadow-lg hover:shadow-xl relative overflow-hidden group"
                        >
                            <span className="relative z-10">ОТПРАВИТЬ</span>
                            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700"></div>
                        </button>
                    </form>

                    {/* Social Media */}
                    <div className="text-center">
                        <p className="text-white text-sm md:text-base mb-6 uppercase tracking-wide">
                            ДЛЯ БОЛЕЕ БЫСТРОЙ СВЯЗИ ВЫ МОЖЕТЕ НАПИСАТЬ НАМ В:
                        </p>
                        <div className="flex justify-center gap-6">
                            <a
                                href="https://instagram.com/vinetki.kz"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex flex-col items-center gap-2"
                            >
                                <div className="w-14 h-14 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                    </svg>
                                </div>
                                <span className="text-white text-xs group-hover:text-orange-300 transition-colors">Instagram</span>
                            </a>
                            <a
                                href="https://wa.me/77066011001"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex flex-col items-center gap-2"
                            >
                                <div className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                    </svg>
                                </div>
                                <span className="text-white text-xs group-hover:text-green-300 transition-colors">WhatsApp</span>
                            </a>
                            <a
                                href="https://t.me/vinetki_kz"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex flex-col items-center gap-2"
                            >
                                <div className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-lg">
                                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                                    </svg>
                                </div>
                                <span className="text-white text-xs group-hover:text-blue-300 transition-colors">Telegram</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Success Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl p-8 max-w-lg w-full mx-4 transform">
                        <div className="text-center">
                            {/* Success Animation */}
                            <div className="mx-auto flex items-center justify-center h-20 w-20 mb-6">
                                <Lottie
                                    animationData={successAnimation}
                                    loop={false}
                                    autoplay={true}
                                    style={{ width: 80, height: 80 }}
                                />
                            </div>

                            {/* Title */}
                            <h3 className="text-2xl font-bold text-gray-900 mb-4 uppercase font-['Prata']">
                                Спасибо за заявку!
                            </h3>

                            {/* Message */}
                            <p className="text-gray-600 mb-8 leading-relaxed">
                                Ваша заявка на обратный звонок успешно отправлена. Наш консультант свяжется с вами в ближайшее время.
                            </p>

                            {/* Quick Contact Options */}
                            <div className="mb-6">
                                <p className="text-sm text-gray-600 mb-3">Или свяжитесь с нами прямо сейчас:</p>
                                <div className="flex justify-center gap-3">
                                    <a
                                        href="https://wa.me/77066011001"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-full text-sm hover:bg-green-600 transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                        </svg>
                                        WhatsApp
                                    </a>
                                    <a
                                        href="tel:+77066011001"
                                        className="flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-full text-sm hover:bg-blue-600 transition-colors"
                                    >
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                                        </svg>
                                        Позвонить
                                    </a>
                                </div>
                            </div>

                            {/* Close Button */}
                            <button
                                onClick={() => setShowModal(false)}
                                className="w-full bg-orange-600 text-white py-3 px-6 rounded-full font-semibold hover:bg-orange-700 transition-all duration-200 transform"
                            >
                                Закрыть
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}