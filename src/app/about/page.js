import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Grid from '@/components/ui/Grid';
import Image from 'next/image';

export default function AboutPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            {/* Hero */}
            <Section variant="dark" padding="lg" className="pt-32">
                <Container>
                    <div className="text-center max-w-3xl mx-auto">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">Our <span className="text-gradient">Mission</span></h1>
                        <p className="text-xl text-[var(--color-text-muted)]">
                            To empower every individual to reach their full potential through world-class fitness experiences and a supportive community.
                        </p>
                    </div>
                </Container>
            </Section>

            {/* Story */}
            <Section variant="default" padding="lg">
                <Container>
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="relative aspect-square rounded-2xl overflow-hidden">
                            <Image
                                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
                                alt="Gym interior"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold mb-6">The Gymzest Story</h2>
                            <div className="space-y-4 text-[var(--color-text-muted)]">
                                <p>
                                    Founded in 2024, Gymzest began with a simple idea: fitness shouldn't just be a chore, it should be a lifestyle. We wanted to create a space that felt more like a sanctuary than a sweatbox.
                                </p>
                                <p>
                                    We combined state-of-the-art equipment with luxury amenities and expert coaching to create an environment where you actually want to spend time.
                                </p>
                                <p>
                                    Today, we are proud to be the home of thousands of members who are transforming their lives, one rep at a time.
                                </p>
                            </div>
                        </div>
                    </div>
                </Container>
            </Section>

            {/* Values */}
            <Section variant="surface" padding="lg">
                <Container>
                    <h2 className="text-3xl font-bold mb-12 text-center">Our Core Values</h2>
                    <Grid cols={3} gap="lg">
                        <div className="p-6 border border-white/5 rounded-xl bg-[#0A0A0A]">
                            <h3 className="text-xl font-bold mb-3 text-[var(--color-primary)]">Excellence</h3>
                            <p className="text-[var(--color-text-muted)]">We never settle for average. From our equipment to our trainers, we provide the best.</p>
                        </div>
                        <div className="p-6 border border-white/5 rounded-xl bg-[#0A0A0A]">
                            <h3 className="text-xl font-bold mb-3 text-[var(--color-primary)]">Community</h3>
                            <p className="text-[var(--color-text-muted)]">We support each other. When one of us wins, we all win.</p>
                        </div>
                        <div className="p-6 border border-white/5 rounded-xl bg-[#0A0A0A]">
                            <h3 className="text-xl font-bold mb-3 text-[var(--color-primary)]">Innovation</h3>
                            <p className="text-[var(--color-text-muted)]">We stay ahead of the curve, constantly upgrading our methods and facilities.</p>
                        </div>
                    </Grid>
                </Container>
            </Section>

            <Footer />
        </main>
    );
}
