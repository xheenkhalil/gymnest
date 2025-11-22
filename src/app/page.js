import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Section from "@/components/ui/Section";
import Container from "@/components/ui/Container";
import Grid from "@/components/ui/Grid";
import Trainers from "@/components/sections/Trainers";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <Section variant="default" padding="none" className="h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-[#050505] z-10" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-50" />
        </div>

        <Container className="relative z-10 text-center animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tight leading-none">
            UNLEASH YOUR <br />
            <span className="text-gradient text-glow">POTENTIAL</span>
          </h1>
          <p className="text-xl md:text-2xl text-[var(--color-text-muted)] max-w-2xl mx-auto mb-12 font-light">
            Experience the ultimate fitness journey with premium equipment, expert guidance, and a community that drives you forward.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <Link href="#membership" className="btn btn-primary min-w-[200px]">
              Start Your Journey
            </Link>
            <Link href="#about" className="btn btn-outline min-w-[200px]">
              Learn More
            </Link>
          </div>
        </Container>
      </Section>

      {/* Features Section (New) */}
      <Section id="features" variant="surface" padding="lg">
        <Container>
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl mb-6">Why <span className="text-[var(--color-primary)]">Gymzest</span>?</h2>
            <p className="text-[var(--color-text-muted)] text-lg max-w-2xl mx-auto">
              We redefine what a gym can be. It's not just a place to work out; it's a sanctuary for your ambition.
            </p>
          </div>

          <Grid cols={3} gap="lg">
            <div className="glass-card p-8 rounded-2xl">
              <div className="text-4xl mb-6">💪</div>
              <h3 className="text-xl font-bold mb-4">Elite Equipment</h3>
              <p className="text-[var(--color-text-muted)]">Train with the latest technology and biomechanically perfect machines.</p>
            </div>
            <div className="glass-card p-8 rounded-2xl">
              <div className="text-4xl mb-6">🧘‍♂️</div>
              <h3 className="text-xl font-bold mb-4">Mind & Body</h3>
              <p className="text-[var(--color-text-muted)]">Dedicated yoga studios and meditation zones to find your balance.</p>
            </div>
            <div className="glass-card p-8 rounded-2xl">
              <div className="text-4xl mb-6">🤝</div>
              <h3 className="text-xl font-bold mb-4">Expert Community</h3>
              <p className="text-[var(--color-text-muted)]">Join a tribe of like-minded individuals pushing for greatness.</p>
            </div>
          </Grid>
        </Container>
      </Section>

      {/* Membership Section */}
      <Section id="membership" variant="default" padding="lg">
        <Container>
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl mb-6">Membership Plans</h2>
            <p className="text-[var(--color-text-muted)] text-lg">Choose the perfect plan for your fitness goals</p>
          </div>

          <Grid cols={3} gap="lg">
            {/* Basic Plan */}
            <div className="glass-card p-10 rounded-2xl flex flex-col h-full">
              <h3 className="text-2xl font-bold mb-2">Essential</h3>
              <div className="text-5xl font-bold mb-8 text-gradient">$29<span className="text-lg text-[var(--color-text-muted)] font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 text-[var(--color-text-muted)] flex-grow">
                <li className="flex items-center gap-3">
                  <CheckIcon /> Access to gym floor
                </li>
                <li className="flex items-center gap-3">
                  <CheckIcon /> Locker room access
                </li>
                <li className="flex items-center gap-3">
                  <CheckIcon /> Free WiFi
                </li>
              </ul>
              <button className="w-full btn btn-outline">Choose Plan</button>
            </div>

            {/* Pro Plan */}
            <div className="glass-card p-10 rounded-2xl border-[var(--color-primary)] relative transform md:-translate-y-8 flex flex-col h-full bg-[#1a1a1a]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[var(--color-primary)] text-black text-xs font-bold px-4 py-2 rounded-full tracking-widest uppercase">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold mb-2 text-[var(--color-primary)]">Pro</h3>
              <div className="text-5xl font-bold mb-8 text-white">$49<span className="text-lg text-[var(--color-text-muted)] font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 text-[var(--color-text-muted)] flex-grow">
                <li className="flex items-center gap-3 text-white">
                  <CheckIcon active /> All Essential features
                </li>
                <li className="flex items-center gap-3 text-white">
                  <CheckIcon active /> Group classes included
                </li>
                <li className="flex items-center gap-3 text-white">
                  <CheckIcon active /> 1 Personal training session
                </li>
                <li className="flex items-center gap-3 text-white">
                  <CheckIcon active /> Sauna access
                </li>
              </ul>
              <button className="w-full btn btn-primary">Choose Plan</button>
            </div>

            {/* Elite Plan */}
            <div className="glass-card p-10 rounded-2xl flex flex-col h-full">
              <h3 className="text-2xl font-bold mb-2">Elite</h3>
              <div className="text-5xl font-bold mb-8 text-gradient">$89<span className="text-lg text-[var(--color-text-muted)] font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8 text-[var(--color-text-muted)] flex-grow">
                <li className="flex items-center gap-3">
                  <CheckIcon /> All Pro features
                </li>
                <li className="flex items-center gap-3">
                  <CheckIcon /> Unlimited personal training
                </li>
                <li className="flex items-center gap-3">
                  <CheckIcon /> Nutrition consultation
                </li>
                <li className="flex items-center gap-3">
                  <CheckIcon /> Private locker
                </li>
              </ul>
              <button className="w-full btn btn-outline">Choose Plan</button>
            </div>
          </Grid>
        </Container>
      </Section>

      <Trainers />
      <Footer />
    </main>
  );
}

function CheckIcon({ active }) {
  return (
    <svg
      className={`w-5 h-5 ${active ? 'text-[var(--color-primary)]' : 'text-white/40'}`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}
