export default function Hero() {
    return (
        <section className="relative pt-24 pb-12 overflow-hidden h-screen">
            {/* Video Background */}
            <div className="absolute inset-0 w-full h-full">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src="/assets/video/bg-video.mp4" type="video/mp4" />
                </video>
                {/* Overlay for better text readability */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/70 to-gray-900/70"></div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-4 h-full relative z-10 flex items-center">
                <div className="text-center w-full">

                    {/* Main Heading */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-lg leading-tight">
                        <span className="block">Мобилограф бесплатно</span>
                        <span className="block text-orange-400">на тарифе VIP!</span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-xl md:text-2xl text-white mb-8 max-w-4xl mx-auto drop-shadow-md leading-relaxed">
                        Нам удается устанавливать невысокие цены на изготовление выпускных альбомов, 
                        сохраняя высочайшее качество проводимых работ и используемых материалов
                    </p>

                    {/* Features List */}
                    <div className="flex flex-wrap justify-center gap-6 mb-8 text-white">
                        <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                            </svg>
                            <span>Профессиональная съемка</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                            </svg>
                            <span>Высокое качество печати</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                            </svg>
                            <span>Быстрая доставка</span>
                        </div>
                    </div>

                    {/* Call to Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button className="group bg-orange-600 border border-orange-600 text-white px-12 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl hover:bg-orange-700 transition-all duration-200 transform hover:scale-105">
                            <span className="flex items-center gap-2">
                                Заказать сейчас
                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
                                </svg>
                            </span>
                        </button>
                        <button className="group border-2 border-white text-white px-12 py-4 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl hover:bg-white hover:text-gray-900 transition-all duration-200">
                            <span className="flex items-center gap-2">
                                Узнать больше
                                <svg className="w-5 h-5 group-hover:text-orange-600 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4V7zm-1-5C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                                </svg>
                            </span>
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
}