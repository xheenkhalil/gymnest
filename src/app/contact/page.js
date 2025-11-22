import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Section from '@/components/ui/Section';
import Container from '@/components/ui/Container';
import Grid from '@/components/ui/Grid';

export default function ContactPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />

            <Section variant="dark" padding="lg" className="pt-32 flex-grow">
                <Container>
                    <div className="text-center mb-16">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">Get in <span className="text-gradient">Touch</span></h1>
                        <p className="text-xl text-[var(--color-text-muted)] max-w-2xl mx-auto">
                            Have questions? We're here to help. Visit us, call us, or send us a message.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12">
                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div className="glass-card p-8 rounded-2xl">
                                <h3 className="text-xl font-bold mb-4">Visit Us</h3>
                                <p className="text-[var(--color-text-muted)]">
                                    123 Fitness Blvd<br />
                                    Los Angeles, CA 90012<br />
                                    United States
                                </p>
                            </div>

                            <div className="glass-card p-8 rounded-2xl">
                                <h3 className="text-xl font-bold mb-4">Contact Info</h3>
                                <p className="text-[var(--color-text-muted)] mb-2">
                                    <span className="text-white font-medium">Phone:</span> (555) 123-4567
                                </p>
                                <p className="text-[var(--color-text-muted)]">
                                    <span className="text-white font-medium">Email:</span> hello@gymzest.com
                                </p>
                            </div>

                            <div className="glass-card p-8 rounded-2xl">
                                <h3 className="text-xl font-bold mb-4">Hours</h3>
                                <div className="flex justify-between text-[var(--color-text-muted)] mb-2">
                                    <span>Mon - Fri</span>
                                    <span>5:00 AM - 11:00 PM</span>
                                </div>
                                <div className="flex justify-between text-[var(--color-text-muted)]">
                                    <span>Sat - Sun</span>
                                    <span>6:00 AM - 9:00 PM</span>
                                </div>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="glass-card p-8 rounded-2xl">
                            <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
                            <form className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium mb-2 text-[var(--color-text-muted)]">First Name</label>
                                        <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 focus:border-[var(--color-primary)] outline-none transition-colors" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2 text-[var(--color-text-muted)]">Last Name</label>
                                        <input type="text" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 focus:border-[var(--color-primary)] outline-none transition-colors" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2 text-[var(--color-text-muted)]">Email</label>
                                    <input type="email" className="w-full bg-black/50 border border-white/10 rounded-lg p-3 focus:border-[var(--color-primary)] outline-none transition-colors" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-2 text-[var(--color-text-muted)]">Message</label>
                                    <textarea rows={4} className="w-full bg-black/50 border border-white/10 rounded-lg p-3 focus:border-[var(--color-primary)] outline-none transition-colors"></textarea>
                                </div>
                                <button type="submit" className="w-full btn btn-primary">Send Message</button>
                            </form>
                        </div>
                    </div>
                </Container>
            </Section>

            <Footer />
        </main>
    );
}
