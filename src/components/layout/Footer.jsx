import React from 'react';
import Link from 'next/link';
import Container from '@/components/ui/Container';

export default function Footer() {
    return (
        <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-10">
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div>
                        <Link href="/" className="text-2xl font-bold tracking-tighter block mb-6">
                            GYM<span className="text-[var(--color-primary)]">ZEST</span>
                        </Link>
                        <p className="text-[var(--color-text-muted)] mb-6 leading-relaxed">
                            Elevating fitness through premium experiences, expert guidance, and a community dedicated to growth.
                        </p>
                        <div className="flex gap-4">
                            {['twitter', 'facebook', 'instagram', 'linkedin'].map((social) => (
                                <a
                                    key={social}
                                    href={`#${social}`}
                                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[var(--color-primary)] hover:text-black transition-all"
                                >
                                    <span className="sr-only">{social}</span>
                                    <div className="w-4 h-4 bg-current rounded-sm" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
                        <ul className="space-y-4">
                            <li><Link href="/" className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">Home</Link></li>
                            <li><Link href="/about" className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">About Us</Link></li>
                            <li><Link href="/pricing" className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">Membership</Link></li>
                            <li><Link href="/contact" className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Programs */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">Programs</h4>
                        <ul className="space-y-4">
                            <li><Link href="/programs/strength" className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">Strength Training</Link></li>
                            <li><Link href="/programs/yoga" className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">Yoga & Mobility</Link></li>
                            <li><Link href="/programs/hiit" className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">HIIT Cardio</Link></li>
                            <li><Link href="/programs/nutrition" className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors">Nutrition Plans</Link></li>
                        </ul>
                    </div>

                    {/* Blog / News */}
                    <div>
                        <h4 className="text-lg font-bold mb-6 text-white">Latest News</h4>
                        <ul className="space-y-6">
                            <li>
                                <Link href="#" className="group block">
                                    <span className="text-xs text-[var(--color-primary)] mb-1 block">Nov 22, 2025</span>
                                    <h5 className="text-sm font-medium group-hover:text-[var(--color-text-muted)] transition-colors">10 Tips for Muscle Recovery</h5>
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="group block">
                                    <span className="text-xs text-[var(--color-primary)] mb-1 block">Nov 18, 2025</span>
                                    <h5 className="text-sm font-medium group-hover:text-[var(--color-text-muted)] transition-colors">The Benefits of Morning Yoga</h5>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[var(--color-text-muted)]">
                    <p>&copy; 2025 Gymzest. All rights reserved.</p>
                    <div className="flex gap-8">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
