
import React, { useState } from 'react';
import Header from './components/Header.tsx';
import Hero from './components/Hero.tsx';
import WhyChooseUs from './components/WhyChooseUs.tsx';
import ServicesTabs from './components/ServicesTabs.tsx';
import ServicesGrid from './components/ServicesGrid.tsx';
import ProcessFlow from './components/ProcessFlow.tsx';
import Comparison from './components/Comparison.tsx';
import Partners from './components/Partners.tsx';
import ContactBanner from './components/ContactBanner.tsx';
import Footer from './components/Footer.tsx';
import ConsultationModal from './components/ConsultationModal.tsx';
import AuthoritiesCarousel from "./components/AuthoritiesCarousel.tsx";

const App: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="bg-brand-white font-sans text-brand-dark">
            <Header />
            <main>
                <Hero onGetConsultationClick={() => setIsModalOpen(true)} />
                <WhyChooseUs />
                <ServicesTabs />
                <ServicesGrid />
                <ProcessFlow />
                <Comparison />
                <AuthoritiesCarousel />
                <Partners />
                <ContactBanner />
            </main>
            <Footer />
            <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
};

export default App;
    