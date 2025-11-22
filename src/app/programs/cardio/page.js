import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Image from 'next/image';

export default function CardioPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <Section variant="dark" padding="none" className="h-[60vh] flex items-center justify-center relative overflow-hidden pt-32">
                <Image
                    src="https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1887&auto=format&fit=crop"
                    alt="Cardio Training"
                    fill
                    className="object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#050505]" />
                <Container className="relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">Cardio & <span className="text-gradient">HIIT</span></h1>
                    <p className="text-xl text-[var(--color-text-muted)] max-w-2xl mx-auto">
                        Boost your endurance, burn calories, and improve heart health with our high-energy cardio sessions.
                    </p>
                </Container>
            </Section>

            <Section variant="default" padding="lg">
                <Container>
                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Program Overview</h2>
                            <p className="text-[var(--color-text-muted)] mb-6">
                                Whether you prefer steady-state endurance or high-intensity interval training, we have the equipment and classes to get your heart racing.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Advanced Treadmills & Ellipticals</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Rowing Machines & Air Bikes</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Group HIIT Classes</span>
                                </li>
                            </ul>
                        </div>
                        <div className="glass-card p-8 rounded-2xl">
                            <h3 className="text-2xl font-bold mb-6">Class Schedule</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span>Tuesday</span>
                                    <span className="text-[var(--color-primary)]">6:00 AM - Morning Burn</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span>Thursday</span>
                                    <span className="text-[var(--color-primary)]">5:30 PM - Tabata Torch</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span>Saturday</span>
                                    <span className="text-[var(--color-primary)]">9:00 AM - Endurance Challenge</span>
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
