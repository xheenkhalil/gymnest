import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Image from 'next/image';

export default function NutritionPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <Section variant="dark" padding="none" className="h-[60vh] flex items-center justify-center relative overflow-hidden pt-32">
                <Image
                    src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop"
                    alt="Healthy Food"
                    fill
                    className="object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-[#050505]" />
                <Container className="relative z-10 text-center">
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">Expert <span className="text-gradient">Nutrition</span></h1>
                    <p className="text-xl text-[var(--color-text-muted)] max-w-2xl mx-auto">
                        Fuel your body right. Our certified nutritionists create personalized plans to help you reach your goals.
                    </p>
                </Container>
            </Section>

            <Section variant="default" padding="lg">
                <Container>
                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Program Overview</h2>
                            <p className="text-[var(--color-text-muted)] mb-6">
                                Exercise is only half the battle. Our nutrition program provides the education and structure you need to make sustainable changes to your diet.
                            </p>
                            <ul className="space-y-4">
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Custom Meal Plans</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Macro Coaching</span>
                                </li>
                                <li className="flex items-center gap-3">
                                    <div className="w-2 h-2 bg-[var(--color-primary)] rounded-full" />
                                    <span>Supplement Guidance</span>
                                </li>
                            </ul>
                        </div>
                        <div className="glass-card p-8 rounded-2xl">
                            <h3 className="text-2xl font-bold mb-6">Consultations</h3>
                            <div className="space-y-4">
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span>Initial Assessment</span>
                                    <span className="text-[var(--color-primary)]">60 Mins</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span>Weekly Check-in</span>
                                    <span className="text-[var(--color-primary)]">15 Mins</span>
                                </div>
                                <div className="flex justify-between border-b border-white/10 pb-4">
                                    <span>Monthly Adjustment</span>
                                    <span className="text-[var(--color-primary)]">30 Mins</span>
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
