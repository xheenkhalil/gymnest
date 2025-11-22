import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Image from 'next/image';

export default function SpaPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <Section variant="dark" padding="none" className="h-[60vh] flex items-center justify-center relative overflow-hidden pt-32">
                <Image
                    src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=2070&auto=format&fit=crop"
                    alt="Spa and Sauna"
                    fill
                    className="object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#050505]" />
                <Container className="relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">Recover & <span className="text-gradient">Relax</span></h1>
                    <p className="text-xl text-[var(--color-text-muted)] max-w-2xl mx-auto">
                        Rejuvenate your body and mind in our luxury spa facilities.
                    </p>
                </Container>
            </Section>

            <Section variant="default" padding="lg">
                <Container>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Luxury Amenities</h2>
                            <p className="text-[var(--color-text-muted)] mb-6">
                                Recovery is just as important as training. Our spa facilities are designed to help you reduce muscle soreness, improve circulation, and de-stress.
                            </p>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Dry Sauna & Steam Room</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Cold Plunge Pools</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Massage Therapy</span>
                                </li>
                            </ul>
                        </div>
                        <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10">
                            <Image
                                src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=2070&auto=format&fit=crop"
                                alt="Spa Interior"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </Container>
            </Section>

            <Footer />
        </main>
    );
}
