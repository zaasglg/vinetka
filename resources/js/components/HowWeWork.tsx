export default function HowWeWork() {
    const workSteps = [
        {
            step: 1,
            title: 'ЗАЯВКА',
            icon: '📝',
            color: 'from-blue-500 to-blue-600',
            borderColor: 'border-blue-200 hover:border-blue-400',
            description: 'Мы предлагаем возможность заказать альбом через Интернет. Для этого достаточно заполнить форму на нашем сайте, и сотрудники компании в кратчайшие сроки свяжутся с вами.'
        },
        {
            step: 2,
            title: 'ПРЕЗЕНТАЦИЯ',
            icon: '📊',
            color: 'from-purple-500 to-purple-600',
            borderColor: 'border-purple-200 hover:border-purple-400',
            description: 'Наши специалисты проведут презентацию образцов альбомов и помогут выбрать подходящий вариант.'
        },
        {
            step: 3,
            title: 'ЗАКЛЮЧЕНИЕ ДОГОВОРА',
            icon: '✍️',
            color: 'from-green-500 to-green-600',
            borderColor: 'border-green-200 hover:border-green-400',
            description: 'Оформление всех необходимых документов для начала работы над вашим проектом.'
        },
        {
            step: 4,
            title: 'ФОТОСЕССИЯ',
            icon: '📸',
            color: 'from-pink-500 to-pink-600',
            borderColor: 'border-pink-200 hover:border-pink-400',
            description: 'Профессиональная фотосъемка в выбранной локации с опытными фотографами.'
        },
        {
            step: 5,
            title: 'ВЕРСТКА АЛЬБОМА',
            icon: '🎨',
            color: 'from-orange-500 to-orange-600',
            borderColor: 'border-orange-200 hover:border-orange-400',
            description: 'Создание уникального дизайна и компоновка фотографий в альбоме.'
        },
        {
            step: 6,
            title: 'АЛЬБОМЫ В РУКИ',
            icon: '🎁',
            color: 'from-teal-500 to-teal-600',
            borderColor: 'border-teal-200 hover:border-teal-400',
            description: 'Печать, сборка и доставка готовых альбомов высочайшего качества.'
        }
    ];

    return (
        <section className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden" id="how-we-work">
            {/* Decorative Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-100 rounded-full opacity-20 blur-3xl"></div>
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-100 rounded-full opacity-20 blur-3xl"></div>
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-['Prata'] uppercase">
                        Как мы работаем
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
                        Простой и понятный процесс создания вашего идеального альбома
                    </p>
                    <div className="w-20 h-1 bg-orange-500 mx-auto"></div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-3">
                    {workSteps.map((item, index) => (
                        <div
                            key={item.step}
                            className="group bg-white p-8 rounded-4xl border border-gray-200 hover:border-orange-300 transition-all duration-300 relative overflow-hidden h-[280px] hover:shadow-lg"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >


                            <div className="relative pt-4">
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                                            {item.title}
                                        </h3>
                                    </div>
                                </div>
                                <p className="text-gray-600 leading-relaxed text-sm">
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Statistics Section */}
                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">500+</div>
                        <div className="text-gray-600 text-sm">Выполненных проектов</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">8</div>
                        <div className="text-gray-600 text-sm">Лет опыта</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">98%</div>
                        <div className="text-gray-600 text-sm">Довольных клиентов</div>
                    </div>
                    <div className="text-center">
                        <div className="text-3xl md:text-4xl font-bold text-orange-600 mb-2">24/7</div>
                        <div className="text-gray-600 text-sm">Поддержка клиентов</div>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="text-center mt-16">
                    <p className="text-lg text-gray-600 mb-6 font-['Prata'] uppercase">
                        Готовы начать? Свяжитесь с нами сегодня!
                    </p>
                    <button className="bg-gradient-to-r from-orange-500 to-orange-600 text-white px-20 py-4 rounded-full text-lg font-semibold hover:shadow-lg transition-all duration-200 hover:scale-105">
                        Оставить заявку
                    </button>
                </div>
            </div>
        </section>
    );
}