import { Head } from '@inertiajs/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Portfolio from '@/components/Portfolio';
import Pricing from '@/components/Pricing';
import ContactForm from '@/components/ContactForm';
import HowWeWork from '@/components/HowWeWork';
import Hero from '@/components/Hero';

interface Portfolio {
    id: number;
    name: string;
    description: string;
    photo: string;
    photo_url?: string;
    youtube_link: string;
}

export default function Home({ portfolios }: { portfolios: Portfolio[] }) {
    return (
        <>
            <Head title="Vinetki.kz - Выпускные альбомы" />

            <main className="min-h-screen bg-white">
                {/* Header / Navigation */}
                <Navbar />

                {/* Hero Section */}
                <Hero />

                {/* How We Work Section */}
                <HowWeWork />

                {/* Contact Form Section */}
                <ContactForm />

                {/* Pricing Section */}
                <Pricing />


                {/* Portfolio Section */}
                <Portfolio portfolios={portfolios} />

                {/* Footer */}
                <Footer />
            </main>
        </>
    );
}
