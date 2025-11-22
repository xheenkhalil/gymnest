import { NextResponse } from 'next/server';

export async function GET() {
    const plans = [
        {
            id: 'essential',
            name: 'Essential',
            price: 29,
            features: ['Access to gym floor', 'Locker room access', 'Free WiFi']
        },
        {
            id: 'pro',
            name: 'Pro',
            price: 49,
            features: ['All Essential features', 'Group classes included', '1 Personal training session', 'Sauna access'],
            popular: true
        },
        {
            id: 'elite',
            name: 'Elite',
            price: 89,
            features: ['All Pro features', 'Unlimited personal training', 'Nutrition consultation', 'Private locker']
        }
    ];

    return NextResponse.json(plans);
}
