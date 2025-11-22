import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Image from 'next/image';

export default function GymFloorPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <Section variant="dark" padding="none" className="h-[60vh] flex items-center justify-center relative overflow-hidden pt-32">
                <Image
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
                    alt="Gym Floor"
                    fill
                    className="object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#050505]" />
                <Container className="relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">The <span className="text-gradient">Gym Floor</span></h1>
                    <p className="text-xl text-[var(--color-text-muted)] max-w-2xl mx-auto">
                        15,000 sq ft of premium training space equipped with the best machinery in the world.
                    </p>
                </Container>
            </Section>

            <Section variant="default" padding="lg">
                <Container>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">World-Class Equipment</h2>
                            <p className="text-[var(--color-text-muted)] mb-6">
                                We've partnered with industry leaders like Hammer Strength, Eleiko, and Rogue to bring you a training facility that rivals professional sports centers.
                            </p>
                            <ul className="space-y-4 mb-8">
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Dedicated Deadlift Platforms</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Dumbbells up to 150lbs</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Functional Training Turf</span>
                                </li>
                            </ul>
                        </div>
                        <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10">
                            <Image
                                src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1887&auto=format&fit=crop"
                                alt="Gym Equipment"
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
