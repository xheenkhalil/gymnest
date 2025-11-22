import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Image from 'next/image';

export default function PoolPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <Section variant="dark" padding="none" className="h-[60vh] flex items-center justify-center relative overflow-hidden pt-32">
                <Image
                    src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070&auto=format&fit=crop"
                    alt="Swimming Pool"
                    fill
                    className="object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#050505]" />
                <Container className="relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">Olympic <span className="text-gradient">Pool</span></h1>
                    <p className="text-xl text-[var(--color-text-muted)] max-w-2xl mx-auto">
                        Dive into our heated, Olympic-sized lap pool for low-impact cardio or recovery.
                    </p>
                </Container>
            </Section>

            <Section variant="default" padding="lg">
                <Container>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Aquatic Center</h2>
                            <p className="text-[var(--color-text-muted)] mb-6">
                                Our aquatic center features a 50-meter heated lap pool, perfect for training or leisure. We also offer aqua aerobics classes and private swim lessons.
                            </p>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>8 Lanes</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Temperature Controlled</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>UV Filtration System</span>
                                </li>
                            </ul>
                        </div>
                        <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10">
                            <Image
                                src="https://images.unsplash.com/photo-1560090995-01632a28895b?q=80&w=2069&auto=format&fit=crop"
                                alt="Pool Lanes"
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
