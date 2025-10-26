import { useState } from 'react';

export default function Pricing() {
    const [selectedCityMinimum, setSelectedCityMinimum] = useState('');
    const [selectedCityStandard, setSelectedCityStandard] = useState('');
    const [selectedCityVip, setSelectedCityVip] = useState('');
    const [customCityMinimum, setCustomCityMinimum] = useState('');
    const [customCityStandard, setCustomCityStandard] = useState('');
    const [customCityVip, setCustomCityVip] = useState('');
    const [phoneMinimum, setPhoneMinimum] = useState('');
    const [phoneStandard, setPhoneStandard] = useState('');
    const [phoneVip, setPhoneVip] = useState('');

    // Modal state
    const [showModal, setShowModal] = useState(false);

    // Pricing options state
    const [minimumOptions, setMinimumOptions] = useState({
        pages: '1',
        size: '21x27',
        liveVignette: false,
        photoshoot: { school: true }
    });

    const [standardOptions, setStandardOptions] = useState({
        pages: '3',
        size: '21x27',
        liveVignette: false,
        photoshoot: {
            school: true,
            outdoor: false,
            studio: false,
            mobilograph: false,
            bus: false
        }
    });

    const [vipOptions, setVipOptions] = useState({
        pages: '6',
        size: '21x27',
        liveVignette: false,
        individualSpread: false,
        photoshoot: {
            school: true,
            studio: true,
            mobilograph: true,
            outdoor: false,
            bus: false,
            lastBell: false,
            graduation: false
        }
    });

    const formatPhoneNumber = (value: string) => {
        // Remove all non-digits
        const digits = value.replace(/\D/g, '');

        // Format as +7 (XXX) XXX-XX-XX
        if (digits.length <= 1) return digits;
        if (digits.length <= 4) return `${digits.slice(0, 1)} (${digits.slice(1)}`;
        if (digits.length <= 7) return `${digits.slice(0, 1)} (${digits.slice(1, 4)}) ${digits.slice(4)}`;
        if (digits.length <= 9) return `${digits.slice(0, 1)} (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
        return `${digits.slice(0, 1)} (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`;
    };

    const handlePhoneChange = (value: string, setter: (value: string) => void) => {
        const formatted = formatPhoneNumber(value);
        setter(formatted);
    };

    // Base prices
    const basePrices = {
        minimum: 8190,
        standard: 9990,
        vip: 15650
    };

    // Price modifiers
    const priceModifiers = {
        pages: {
            '1': 0,
            '3': 1800,
            '6': 4500,
            '8': 6000,
            '10': 7500
        },
        size: {
            '21x27': 0,
            '24x30': 2000,
            '30x30': 3500
        },
        photoshoot: {
            school: 0,
            outdoor: 3000,
            studio: 2500,
            mobilograph: 4000,
            bus: 1500,
            lastBell: 2000,
            graduation: 3500
        },
        extras: {
            liveVignette: 1500,
            individualSpread: 2500
        }
    };

    // Calculate prices
    const calculatePrice = (basePrice: number, options: any) => {
        let totalPrice = basePrice;

        // Add page cost
        totalPrice += priceModifiers.pages[options.pages as keyof typeof priceModifiers.pages] || 0;

        // Add size cost
        totalPrice += priceModifiers.size[options.size as keyof typeof priceModifiers.size] || 0;

        // Add photoshoot costs
        Object.entries(options.photoshoot).forEach(([key, value]) => {
            if (value && key !== 'school') { // school is included in base price
                totalPrice += priceModifiers.photoshoot[key as keyof typeof priceModifiers.photoshoot] || 0;
            }
        });

        // Add extras
        if (options.liveVignette) totalPrice += priceModifiers.extras.liveVignette;
        if (options.individualSpread) totalPrice += priceModifiers.extras.individualSpread;

        return totalPrice;
    };

    const minimumPrice = calculatePrice(basePrices.minimum, minimumOptions);
    const standardPrice = calculatePrice(basePrices.standard, standardOptions);
    const vipPrice = calculatePrice(basePrices.vip, vipOptions);

    const minimumOriginalPrice = Math.round(minimumPrice / 0.8); // 20% discount
    const standardOriginalPrice = Math.round(standardPrice / 0.8);
    const vipOriginalPrice = Math.round(vipPrice / 0.8);

    // Handle form submission
    const handleSubmit = (e: React.FormEvent, tariff: string) => {
        e.preventDefault();
        // Here you would normally send the data to your backend
        console.log(`Заявка отправлена для тарифа: ${tariff}`);
        setShowModal(true);
    };

    const cities = [
        'Алматы',
        'Нур-Султан (Астана)',
        'Шымкент',
        'Караганда',
        'Актобе',
        'Тараз',
        'Павлодар',
        'Другое'
    ];

    return (
        <section className="py-20 bg-gradient-to-b from-gray-50 to-white" id="prices">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-['Prata'] uppercase">
                        Тарифы и цены
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Выберите подходящий тариф для создания вашего идеального выпускного альбома
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-6 max-w-7xl mx-auto">
                    {/* MINIMUM Tariff */}
                    <div className="bg-white border border-gray-200 rounded-4xl p-6 relative transition-all flex flex-col h-full hover:shadow-lg">
                        <h4 className="text-xl font-bold text-center mb-4 text-gray-900 uppercase font-['Prata']">Тариф MINIMUM</h4>
                        <form onSubmit={(e) => handleSubmit(e, 'MINIMUM')}>
                            <div className="space-y-3 mb-6">
                                <p className="text-sm text-gray-900">Твердая обложка</p>
                                <p className="text-sm text-gray-900">Пластиковые страницы</p>
                                <p className="text-sm text-gray-900">Редактура, дизайн, верстка</p>
                                <div className="border-t border-gray-200 pt-3">
                                    <p className="font-semibold mb-2 text-gray-900">ФОТОСЪЕМКА:</p>
                                    <label className="flex items-center gap-2 text-sm text-gray-900">
                                        <input type="checkbox" className="rounded" defaultChecked />
                                        <span>В школе или в ВУЗе</span>
                                    </label>
                                </div>
                                <select
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 appearance-none"
                                    value={minimumOptions.pages}
                                    onChange={(e) => setMinimumOptions({ ...minimumOptions, pages: e.target.value })}
                                >
                                    <option value="1">1 разворот (2 страниц)</option>
                                    <option value="3">3 разворот (6 страниц) +1,800 тг</option>
                                </select>
                                <select
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 appearance-none"
                                    value={minimumOptions.size}
                                    onChange={(e) => setMinimumOptions({ ...minimumOptions, size: e.target.value })}
                                >
                                    <option value="21x27">21×27 см</option>
                                    <option value="24x30">24×30 см +2,000 тг</option>
                                    <option value="30x30">30×30 см +3,500 тг</option>
                                </select>
                                <label className="flex items-center gap-2 text-sm text-gray-900">
                                    <input
                                        type="checkbox"
                                        className="rounded"
                                        checked={minimumOptions.liveVignette}
                                        onChange={(e) => setMinimumOptions({ ...minimumOptions, liveVignette: e.target.checked })}
                                    />
                                    <span>Живая виньетка +1,500 тг</span>
                                </label>
                            </div>
                            <div className="mt-auto">
                                <div className="border-t border-gray-200 pt-4 mb-4">
                                    <p className="text-red-600 text-2xl font-bold line-through">{minimumOriginalPrice.toLocaleString()} тг.</p>
                                    <p className="text-green-700 text-3xl font-bold">{minimumPrice.toLocaleString()} тг. со скидкой</p>
                                </div>
                                <select
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 text-gray-900 appearance-none"
                                    value={selectedCityMinimum}
                                    onChange={(e) => setSelectedCityMinimum(e.target.value)}
                                >
                                    <option value="">Выберите город</option>
                                    {cities.map((city) => (
                                        <option key={city} value={city}>{city}</option>
                                    ))}
                                </select>
                                {selectedCityMinimum === 'Другое' && (
                                    <input
                                        type="text"
                                        placeholder="Введите название города"
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        value={customCityMinimum}
                                        onChange={(e) => setCustomCityMinimum(e.target.value)}
                                    />
                                )}
                                <div className="mb-3">
                                    <input
                                        type="tel"
                                        placeholder="+7 (___) ___-__-__"
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        value={phoneMinimum ? `+${phoneMinimum}` : ''}
                                        onChange={(e) => handlePhoneChange(e.target.value.replace('+', ''), setPhoneMinimum)}
                                        maxLength={18}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-orange-600 text-white py-3 rounded-full font-semibold hover:bg-orange-700 transition-all relative overflow-hidden group"
                                >
                                    <span className="relative z-10">Отправить</span>
                                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700"></div>
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* STANDARD Tariff */}
                    <div className="bg-white border border-gray-200 rounded-4xl p-6 relative transition-all flex flex-col h-full hover:shadow-lg">
                        <h4 className="text-xl font-bold text-center mb-4 text-gray-900 uppercase font-['Prata']">Тариф STANDARD</h4>
                        <form onSubmit={(e) => handleSubmit(e, 'STANDARD')}>
                            <div className="space-y-3 mb-6">
                                <p className="text-sm text-gray-900">Твердая обложка</p>
                                <p className="text-sm text-gray-900">Пластиковые страницы</p>
                                <p className="text-sm text-gray-900">Редактура, дизайн, верстка</p>
                                <div className="border-t border-gray-200 pt-3">
                                    <p className="font-semibold mb-2 text-gray-900">ФОТОСЪЕМКА:</p>
                                    <label className="flex items-center gap-2 text-sm text-gray-900">
                                        <input type="checkbox" className="rounded" defaultChecked />
                                        <span>В школе или в ВУЗе</span>
                                    </label>
                                    <label className="flex items-center gap-2 text-sm mt-2 text-gray-900">
                                        <input
                                            type="checkbox"
                                            className="rounded"
                                            checked={standardOptions.photoshoot.outdoor}
                                            onChange={(e) => setStandardOptions({
                                                ...standardOptions,
                                                photoshoot: { ...standardOptions.photoshoot, outdoor: e.target.checked }
                                            })}
                                        />
                                        <span>Прогулочная +3,000 тг</span>
                                    </label>
                                    <label className="flex items-center gap-2 text-sm mt-2 text-gray-900">
                                        <input
                                            type="checkbox"
                                            className="rounded"
                                            checked={standardOptions.photoshoot.studio}
                                            onChange={(e) => setStandardOptions({
                                                ...standardOptions,
                                                photoshoot: { ...standardOptions.photoshoot, studio: e.target.checked }
                                            })}
                                        />
                                        <span>Фотостудия +2,500 тг</span>
                                    </label>
                                    <label className="flex items-center gap-2 text-sm mt-2 text-gray-900">
                                        <input
                                            type="checkbox"
                                            className="rounded"
                                            checked={standardOptions.photoshoot.mobilograph}
                                            onChange={(e) => setStandardOptions({
                                                ...standardOptions,
                                                photoshoot: { ...standardOptions.photoshoot, mobilograph: e.target.checked }
                                            })}
                                        />
                                        <span>Мобилограф +4,000 тг</span>
                                    </label>
                                    <label className="flex items-center gap-2 text-sm mt-2 text-gray-900">
                                        <input
                                            type="checkbox"
                                            className="rounded"
                                            checked={standardOptions.photoshoot.bus}
                                            onChange={(e) => setStandardOptions({
                                                ...standardOptions,
                                                photoshoot: { ...standardOptions.photoshoot, bus: e.target.checked }
                                            })}
                                        />
                                        <span>Автобус +1,500 тг</span>
                                    </label>
                                </div>
                                <select
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 appearance-none"
                                    value={standardOptions.pages}
                                    onChange={(e) => setStandardOptions({ ...standardOptions, pages: e.target.value })}
                                >
                                    <option value="3">3 разворот (6 страниц)</option>
                                    <option value="6">6 разворот (12 страниц) +2,700 тг</option>
                                    <option value="8">8 разворот (16 страниц) +4,200 тг</option>
                                </select>
                                <select
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 appearance-none"
                                    value={standardOptions.size}
                                    onChange={(e) => setStandardOptions({ ...standardOptions, size: e.target.value })}
                                >
                                    <option value="21x27">21×27 см</option>
                                    <option value="24x30">24×30 см +2,000 тг</option>
                                    <option value="30x30">30×30 см +3,500 тг</option>
                                </select>
                                <label className="flex items-center gap-2 text-sm text-gray-900">
                                    <input
                                        type="checkbox"
                                        className="rounded"
                                        checked={standardOptions.liveVignette}
                                        onChange={(e) => setStandardOptions({ ...standardOptions, liveVignette: e.target.checked })}
                                    />
                                    <span>Живая виньетка +1,500 тг</span>
                                </label>
                            </div>
                            <div className="mt-auto">
                                <div className="border-t border-gray-200 pt-4 mb-4">
                                    <p className="text-red-600 text-2xl font-bold line-through">{standardOriginalPrice.toLocaleString()} тг.</p>
                                    <p className="text-green-700 text-3xl font-bold">{standardPrice.toLocaleString()} тг. со скидкой</p>
                                </div>
                                <select
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 text-gray-900 appearance-none"
                                    value={selectedCityStandard}
                                    onChange={(e) => setSelectedCityStandard(e.target.value)}
                                >
                                    <option value="">Выберите город</option>
                                    {cities.map((city) => (
                                        <option key={city} value={city}>{city}</option>
                                    ))}
                                </select>
                                {selectedCityStandard === 'Другое' && (
                                    <input
                                        type="text"
                                        placeholder="Введите название города"
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        value={customCityStandard}
                                        onChange={(e) => setCustomCityStandard(e.target.value)}
                                    />
                                )}
                                <div className="mb-3">
                                    <input
                                        type="tel"
                                        placeholder="+7 (___) ___-__-__"
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        value={phoneStandard ? `+${phoneStandard}` : ''}
                                        onChange={(e) => handlePhoneChange(e.target.value.replace('+', ''), setPhoneStandard)}
                                        maxLength={18}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-orange-600 text-white py-3 rounded-full font-semibold hover:bg-orange-700 transition-all relative overflow-hidden group"
                                >
                                    <span className="relative z-10">Отправить</span>
                                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700"></div>
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* VIP Tariff */}
                    <div className="bg-white border border-gray-200 rounded-4xl p-6 relative transition-all flex flex-col h-full hover:shadow-lg">
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-orange-500 text-white px-4 py-1 rounded-full text-xs font-bold">
                            ПОПУЛЯРНЫЙ
                        </div>
                        <h4 className="text-xl font-bold text-center mb-4 text-gray-900 uppercase font-['Prata']">Тариф VIP</h4>
                        <form onSubmit={(e) => handleSubmit(e, 'VIP')}>
                            <div className="space-y-3 mb-6">
                                <p className="text-sm text-gray-900">Твердая обложка</p>
                                <p className="text-sm text-gray-900">Пластиковые страницы</p>
                                <p className="text-sm text-gray-900">Редактура, дизайн, верстка</p>
                                <div className="border-t border-gray-200 pt-3">
                                    <p className="font-semibold mb-2 text-gray-900">ФОТОСЪЕМКА:</p>
                                    <label className="flex items-center gap-2 text-sm text-gray-900">
                                        <input type="checkbox" className="rounded" defaultChecked />
                                        <span>В школе или в ВУЗе</span>
                                    </label>
                                    <label className="flex items-center gap-2 text-sm mt-2 text-gray-900">
                                        <input type="checkbox" className="rounded" defaultChecked />
                                        <span>Фотостудия</span>
                                    </label>
                                    <label className="flex items-center gap-2 text-sm mt-2 text-gray-900">
                                        <input type="checkbox" className="rounded" defaultChecked />
                                        <span>Мобилограф <span className="text-green-600 font-bold">(Бесплатно)</span></span>
                                    </label>
                                    <label className="flex items-center gap-2 text-sm mt-2 text-gray-900">
                                        <input
                                            type="checkbox"
                                            className="rounded"
                                            checked={vipOptions.photoshoot.outdoor}
                                            onChange={(e) => setVipOptions({
                                                ...vipOptions,
                                                photoshoot: { ...vipOptions.photoshoot, outdoor: e.target.checked }
                                            })}
                                        />
                                        <span>Прогулочная +3,000 тг</span>
                                    </label>
                                    <label className="flex items-center gap-2 text-sm mt-2 text-gray-900">
                                        <input
                                            type="checkbox"
                                            className="rounded"
                                            checked={vipOptions.photoshoot.bus}
                                            onChange={(e) => setVipOptions({
                                                ...vipOptions,
                                                photoshoot: { ...vipOptions.photoshoot, bus: e.target.checked }
                                            })}
                                        />
                                        <span>Автобус +1,500 тг</span>
                                    </label>
                                    <label className="flex items-center gap-2 text-sm mt-2 text-gray-900">
                                        <input
                                            type="checkbox"
                                            className="rounded"
                                            checked={vipOptions.photoshoot.lastBell}
                                            onChange={(e) => setVipOptions({
                                                ...vipOptions,
                                                photoshoot: { ...vipOptions.photoshoot, lastBell: e.target.checked }
                                            })}
                                        />
                                        <span>Последний звонок +2,000 тг</span>
                                    </label>
                                    <label className="flex items-center gap-2 text-sm mt-2 text-gray-900">
                                        <input
                                            type="checkbox"
                                            className="rounded"
                                            checked={vipOptions.photoshoot.graduation}
                                            onChange={(e) => setVipOptions({
                                                ...vipOptions,
                                                photoshoot: { ...vipOptions.photoshoot, graduation: e.target.checked }
                                            })}
                                        />
                                        <span>Выпускной бал +3,500 тг</span>
                                    </label>
                                </div>
                                <select
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 appearance-none"
                                    value={vipOptions.pages}
                                    onChange={(e) => setVipOptions({ ...vipOptions, pages: e.target.value })}
                                >
                                    <option value="6">6 разворот (12 страниц)</option>
                                    <option value="8">8 разворот (16 страниц) +1,500 тг</option>
                                    <option value="10">10 разворот (20 страниц) +3,000 тг</option>
                                </select>
                                <select
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 appearance-none"
                                    value={vipOptions.size}
                                    onChange={(e) => setVipOptions({ ...vipOptions, size: e.target.value })}
                                >
                                    <option value="21x27">21×27 см</option>
                                    <option value="24x30">24×30 см +2,000 тг</option>
                                    <option value="30x30">30×30 см +3,500 тг</option>
                                </select>
                                <label className="flex items-center gap-2 text-sm text-gray-900">
                                    <input
                                        type="checkbox"
                                        className="rounded"
                                        checked={vipOptions.individualSpread}
                                        onChange={(e) => setVipOptions({ ...vipOptions, individualSpread: e.target.checked })}
                                    />
                                    <span>Индивидуальный разворот +2,500 тг</span>
                                </label>
                                <label className="flex items-center gap-2 text-sm text-gray-900">
                                    <input
                                        type="checkbox"
                                        className="rounded"
                                        checked={vipOptions.liveVignette}
                                        onChange={(e) => setVipOptions({ ...vipOptions, liveVignette: e.target.checked })}
                                    />
                                    <span>Живая виньетка +1,500 тг</span>
                                </label>
                            </div>
                            <div className="mt-auto">
                                <div className="border-t border-gray-200 pt-4 mb-4">
                                    <p className="text-red-600 text-2xl font-bold line-through">{vipOriginalPrice.toLocaleString()} тг.</p>
                                    <p className="text-green-700 text-3xl font-bold">{vipPrice.toLocaleString()} тг. со скидкой</p>
                                </div>
                                <select
                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 text-gray-900 appearance-none"
                                    value={selectedCityVip}
                                    onChange={(e) => setSelectedCityVip(e.target.value)}
                                >
                                    <option value="">Выберите город</option>
                                    {cities.map((city) => (
                                        <option key={city} value={city}>{city}</option>
                                    ))}
                                </select>
                                {selectedCityVip === 'Другое' && (
                                    <input
                                        type="text"
                                        placeholder="Введите название города"
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm mb-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        value={customCityVip}
                                        onChange={(e) => setCustomCityVip(e.target.value)}
                                    />
                                )}
                                <div className="mb-3">
                                    <input
                                        type="tel"
                                        placeholder="+7 (___) ___-__-__"
                                        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                                        value={phoneVip ? `+${phoneVip}` : ''}
                                        onChange={(e) => handlePhoneChange(e.target.value.replace('+', ''), setPhoneVip)}
                                        maxLength={18}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-orange-600 text-white py-3 rounded-full font-semibold hover:bg-orange-700 transition-all relative overflow-hidden group"
                                >
                                    <span className="relative z-10">Отправить</span>
                                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:translate-x-full transition-transform duration-700"></div>
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Thank You Modal */}
                {showModal && (
                    <div className="fixed inset-0 bg-black/80 bg-opacity-50 flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-2xl p-8 max-w-lg w-full mx-4 transform">
                            <div className="text-center">
                                {/* Success Icon */}
                                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
                                    <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>

                                {/* Title */}
                                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-['Prata']">
                                    Спасибо, ваша заявка принята!
                                </h3>

                                {/* Message */}
                                <p className="text-gray-600 mb-8 leading-relaxed">
                                    Мы свяжемся с вами в ближайшее время для уточнения деталей и обсуждения вашего заказа.
                                </p>


                                {/* Close Button */}
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="w-full bg-orange-600 text-white py-3 px-6 rounded-full font-semibold hover:bg-orange-700 transition-all duration-200 transform cursor-pointer"
                                >
                                    Закрыть
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}