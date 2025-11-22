import React from 'react';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Grid from '@/components/ui/Grid';
import Image from 'next/image';

const trainers = [
    {
        name: "Alex Rivera",
        role: "Head Coach",
        image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1887&auto=format&fit=crop",
        socials: ["twitter", "instagram"]
    },
    {
        name: "Sarah Chen",
        role: "Yoga Instructor",
        image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1887&auto=format&fit=crop",
        socials: ["instagram"]
    },
    {
        name: "Marcus Johnson",
        role: "HIIT Specialist",
        image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
        socials: ["twitter", "linkedin"]
    },
    {
        name: "Elena Rodriguez",
        role: "Nutritionist",
        image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=1887&auto=format&fit=crop",
        socials: ["instagram", "linkedin"]
    },
    {
        name: "David Kim",
        role: "Strength Coach",
        image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1887&auto=format&fit=crop",
        socials: ["twitter"]
    },
    {
        name: "Jessica Bloom",
        role: "Rehab Specialist",
        image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop",
        socials: ["linkedin"]
    }
];

export default function Trainers() {
    return (
        <Section id="trainers" variant="dark" padding="lg">
            <Container>
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl mb-6">Meet Our <span className="text-gradient">Experts</span></h2>
                    <p className="text-[var(--color-text-muted)] text-lg max-w-2xl mx-auto">
                        Guided by the best in the industry to help you achieve your peak performance.
                    </p>
                </div>

                <Grid cols={3} gap="lg">
                    {trainers.map((trainer) => (
                        <div key={trainer.name} className="group relative overflow-hidden rounded-2xl aspect-[3/4]">
                            <Image
                                src={trainer.image}
                                alt={trainer.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                            <div className="absolute bottom-0 left-0 w-full p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                                <h3 className="text-2xl font-bold mb-1">{trainer.name}</h3>
                                <p className="text-[var(--color-primary)] font-medium mb-4">{trainer.role}</p>

                                <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                                    {trainer.socials.map(social => (
                                        <div key={social} className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-primary)] hover:text-black cursor-pointer transition-colors">
                                            <span className="capitalize text-xs">{social[0]}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </Grid>
            </Container>
        </Section>
    );
}
