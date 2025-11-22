import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Image from 'next/image';

export default function HIITPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <Section variant="dark" padding="none" className="h-[60vh] flex items-center justify-center relative overflow-hidden pt-32">
                <Image
                    src="https://images.unsplash.com/photo-1517963879466-e9b5ce382569?q=80&w=1887&auto=format&fit=crop"
                    alt="HIIT Workout"
                    fill
                    className="object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#050505]" />
                <Container className="relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">High Intensity <span className="text-gradient">Intervals</span></h1>
                    <p className="text-xl text-[var(--color-text-muted)] max-w-2xl mx-auto">
                        Maximum results in minimum time. Push your limits with our signature HIIT classes.
                    </p>
                </Container>
            </Section>

            <Section variant="default" padding="lg">
                <Container>
                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Program Overview</h2>
                            <p className="text-[var(--color-text-muted)] mb-6">
                                Our HIIT program combines short bursts of intense exercise with periods of rest or lower-intensity exercise. It's scientifically proven to burn more fat and improve cardiovascular health.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Heart Rate Monitoring</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Functional Movements</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Afterburn Effect</span>
                                </li>
                            </ul>
                        </div>
                        <div className="glass-card p-8 rounded-2xl">
                            <h3 className="text-2xl font-bold mb-6">Class Schedule</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span>Mon/Wed/Fri</span>
                                    <span className="text-[var(--color-primary)]">6:00 AM - Wake Up Call</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span>Tue/Thu</span>
                                    <span className="text-[var(--color-primary)]">12:00 PM - Lunch Crunch</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span>Daily</span>
                                    <span className="text-[var(--color-primary)]">6:00 PM - Afterburn</span>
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
