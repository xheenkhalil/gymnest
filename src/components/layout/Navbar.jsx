"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeMegaMenu, setActiveMegaMenu] = useState(null);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
        setActiveMegaMenu(null);
    }, [pathname]);

    const navLinks = [
        { name: "Home", href: "/" },
        {
            name: "Features",
            href: "/#features",
            megaMenu: [
                {
                    title: "Programs",
                    items: [
                        { label: "Strength Training", href: "/programs/strength", desc: "Build muscle and power" },
                        { label: "Cardio & HIIT", href: "/programs/cardio", desc: "Boost endurance and burn fat" },
                        { label: "Yoga & Mobility", href: "/programs/yoga", desc: "Improve flexibility and balance" },
                    ]
                },
                {
                    title: "Facilities",
                    items: [
                        { label: "Gym Floor", href: "/facilities/gym-floor", desc: "State-of-the-art equipment" },
                        { label: "Swimming Pool", href: "/facilities/pool", desc: "Olympic sized heated pool" },
                        { label: "Sauna & Spa", href: "/facilities/spa", desc: "Relax and recover" },
                    ]
                }
            ]
        },
        { name: "Pricing", href: "/pricing" },
        { name: "Trainers", href: "/#trainers" },
    ];

    return (
        <>
            <nav
                className={`fixed w-full z-50 transition-all duration-300 ${isScrolled || isMobileMenuOpen ? "bg-black/90 backdrop-blur-md border-b border-white/10" : "bg-transparent"
                    }`}
            >
                <div className="container h-20 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="text-2xl font-bold tracking-tighter z-50 relative">
                        GYM<span className="text-[var(--color-primary)]">ZEST</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <div
                                key={link.name}
                                className="relative group h-20 flex items-center"
                                onMouseEnter={() => link.megaMenu && setActiveMegaMenu(link.name)}
                                onMouseLeave={() => link.megaMenu && setActiveMegaMenu(null)}
                            >
                                <Link
                                    href={link.href}
                                    className="text-sm font-medium text-[var(--color-text-muted)] hover:text-white transition-colors py-2"
                                >
                                    {link.name}
                                </Link>

                                {/* Megamenu */}
                                {link.megaMenu && activeMegaMenu === link.name && (
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-[#0A0A0A] border border-white/10 rounded-b-xl shadow-2xl p-6 grid grid-cols-2 gap-8 animate-fade-in">
                                        {link.megaMenu.map((section) => (
                                            <div key={section.title}>
                                                <h4 className="text-[var(--color-primary)] font-bold mb-4 uppercase text-xs tracking-wider">{section.title}</h4>
                                                <ul className="space-y-3">
                                                    {section.items.map((item) => (
                                                        <li key={item.label}>
                                                            <Link href={item.href} className="group/item block">
                                                                <div className="text-white font-medium group-hover/item:text-[var(--color-primary)] transition-colors">
                                                                    {item.label}
                                                                </div>
                                                                <div className="text-xs text-[var(--color-text-muted)]">
                                                                    {item.desc}
                                                                </div>
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* CTA & Mobile Toggle */}
                    <div className="flex items-center gap-4">
                        <Link href="/login" className="hidden md:inline-flex btn btn-primary text-sm">
                            Join Now
                        </Link>

                        <button
                            className="md:hidden z-50 relative p-2 text-white"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        >
                            <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? "rotate-45 translate-y-1.5" : "mb-1.5"}`} />
                            <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? "opacity-0" : "mb-1.5"}`} />
                            <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Drawer */}
            <div
                className={`fixed inset-0 bg-black z-40 transition-transform duration-300 md:hidden pt-24 px-6 ${isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex flex-col gap-6 text-lg font-medium">
                    {navLinks.map((link) => (
                        <div key={link.name}>
                            <Link href={link.href} className="block text-white mb-2">
                                {link.name}
                            </Link>
                            {link.megaMenu && (
                                <div className="pl-4 border-l border-white/10 space-y-4 mt-2">
                                    {link.megaMenu.map(section => (
                                        <div key={section.title}>
                                            <h5 className="text-[var(--color-primary)] text-xs uppercase tracking-wider mb-2">{section.title}</h5>
                                            {section.items.map(item => (
                                                <Link key={item.label} href={item.href} className="block text-sm text-[var(--color-text-muted)] mb-2">
                                                    {item.label}
                                                </Link>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                    <hr className="border-white/10 my-2" />
                    <Link href="/login" className="btn btn-primary text-center">
                        Join Now
                    </Link>
                </div>
            </div>
        </>
    );
}
