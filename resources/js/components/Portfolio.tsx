import { useState, useEffect } from 'react';

interface Portfolio {
    id: number;
    name: string;
    description: string;
    photo: string;
    photo_url?: string;
    youtube_link: string;
}

interface PortfolioProps {
    portfolios: Portfolio[];
}

export default function Portfolio({ portfolios }: PortfolioProps) {
    const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

    // Extract YouTube video ID from URL
    const getYouTubeVideoId = (url: string) => {
        if (!url) return null;

        // Handle different YouTube URL formats
        const patterns = [
            /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^#&?]*)/,
            /^([a-zA-Z0-9_-]{11})$/ // Direct video ID
        ];

        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match && match[1] && match[1].length === 11) {
                return match[1];
            }
        }

        return null;
    };

    const handleImageClick = (portfolio: Portfolio) => {
        console.log('Portfolio clicked:', portfolio);
        console.log('YouTube link:', portfolio.youtube_link);

        // For testing, let's always open a modal with a test video if no youtube_link
        if (portfolio.youtube_link) {
            const videoId = getYouTubeVideoId(portfolio.youtube_link);
            console.log('Extracted video ID:', videoId);
            if (videoId) {
                setSelectedVideo(videoId);
            } else {
                // If URL parsing fails, try to use the link directly as video ID
                console.log('URL parsing failed, trying direct link');
                setSelectedVideo(portfolio.youtube_link);
            }
        } else {
            // For testing purposes, use a default video ID
            console.log('No YouTube link, using test video');
            setSelectedVideo('dQw4w9WgXcQ'); // Test video ID
        }
    };

    const closeModal = () => {
        setSelectedVideo(null);
    };

    // Handle keyboard events
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && selectedVideo) {
                closeModal();
            }
        };

        if (selectedVideo) {
            document.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [selectedVideo]);
    return (
        <section className="py-20 bg-gray-50" id="albums">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-['Prata'] uppercase">
                        Портфолио наших работ
                    </h2>
                    <div className="w-20 h-1 bg-orange-500 mx-auto mb-8"></div>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6 leading-relaxed">
                        Каждый выпускной альбом — это уникальная история, рассказанная через профессиональные фотографии и креативный дизайн
                    </p>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-8">
                        Посмотрите примеры наших работ и убедитесь в высоком качестве исполнения. Нажмите на любое изображение, чтобы посмотреть видеопрезентацию альбома.
                    </p>

                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {portfolios && portfolios.length > 0 ? (
                        portfolios.map((portfolio: Portfolio) => (
                            <div
                                key={portfolio.id}
                                className="aspect-square bg-gray-200 overflow-hidden cursor-pointer relative group hover:shadow-lg transition-all duration-300"
                                onClick={() => handleImageClick(portfolio)}
                                title={portfolio.youtube_link ? "Нажмите для просмотра видео" : "Нажмите для просмотра"}
                            >
                                {portfolio.photo_url ? (
                                    <>
                                        <img
                                            src={portfolio.photo_url}
                                            alt={portfolio.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            onError={(e) => {
                                                e.currentTarget.onerror = null;
                                                e.currentTarget.src = '/assets/images/no-image.svg';
                                            }}
                                        />
                                        {/* Video Play Button Overlay */}
                                        {portfolio.youtube_link && (
                                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                                                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:scale-110">
                                                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M8 5v14l11-7z" />
                                                    </svg>
                                                </div>
                                            </div>
                                        )}
                                        {/* Video Badge */}
                                        {portfolio.youtube_link && (
                                            <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold">
                                                VIDEO
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 p-4">
                                        <span className="font-medium text-center">{portfolio.name}</span>
                                        {portfolio.youtube_link && (
                                            <span className="mt-2 text-xs text-orange-500">Видео доступно</span>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))
                    ) : (
                        Array.from({ length: 4 }).map((_, index) => (
                            <div
                                key={index}
                                className="aspect-square bg-gray-200 rounded-lg overflow-hidden"
                            >
                                <div className="w-full h-full flex items-center justify-center text-gray-400">
                                    <span>Нет данных</span>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* YouTube Video Modal */}
                {selectedVideo && (
                    <div className="fixed inset-0 bg-black/70 bg-opacity-75 flex items-center justify-center z-50 p-4">
                        <div className="relative w-full max-w-4xl mx-auto">
                            {/* Close Button */}
                            <button
                                onClick={closeModal}
                                className="absolute -top-24 right-0 text-white hover:text-gray-300 transition-colors z-10 cursor-pointer"
                            >
                                <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            {/* Video Container */}
                            <div className="relative w-full bg-black rounded-lg" style={{ paddingBottom: '56.25%' }}>
                                <iframe
                                    className="absolute top-0 left-0 w-full h-full rounded-lg"
                                    src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1&rel=0&modestbranding=1`}
                                    title="YouTube video player"
                                    style={{ border: 'none' }}
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                    allowFullScreen
                                ></iframe>
                            </div>

                            {/* Modal Background Click to Close */}
                            <div
                                className="absolute inset-0 -z-10"
                                onClick={closeModal}
                            ></div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}