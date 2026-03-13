'use client';

import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { Process } from '@/components/Process';
import { TechStack } from '@/components/TechStack';
import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
    return (
        <div className="size-full bg-[#030818]">
            <Header />
            <main>
                <Hero />
                <Services />
                <Process />
                <TechStack />
                <About />
                <Contact />
            </main>
            <Footer />
        </div>
    );
}
