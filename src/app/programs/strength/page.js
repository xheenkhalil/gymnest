import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Image from 'next/image';

export default function StrengthPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <Section variant="dark" padding="none" className="h-[60vh] flex items-center justify-center relative overflow-hidden pt-32">
                <Image
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
                    alt="Strength Training"
                    fill
                    className="object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#050505]" />
                <Container className="relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">Strength <span className="text-gradient">Training</span></h1>
                    <p className="text-xl text-[var(--color-text-muted)] max-w-2xl mx-auto">
                        Build raw power and sculpt your physique with our comprehensive strength programs.
                    </p>
                </Container>
            </Section>

            <Section variant="default" padding="lg">
                <Container>
                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Program Overview</h2>
                            <p className="text-[var(--color-text-muted)] mb-6">
                                Our strength training program is designed for all levels, from beginners to competitive lifters. We focus on compound movements, progressive overload, and perfect form to ensure safe and effective gains.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Olympic Lifting Platforms</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Free Weights up to 150lbs</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Power Racks & Smith Machines</span>
                                </li>
                            </ul>
                        </div>
                        <div className="glass-card p-8 rounded-2xl">
                            <h3 className="text-2xl font-bold mb-6">Class Schedule</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span>Monday</span>
                                    <span className="text-[var(--color-primary)]">6:00 PM - Power Hour</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span>Wednesday</span>
                                    <span className="text-[var(--color-primary)]">7:00 PM - Deadlift Clinic</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span>Friday</span>
                                    <span className="text-[var(--color-primary)]">6:00 PM - Upper Body Blast</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>

            <Footer />
        </main>
    );
}
