
import React from 'react';
import type { ServiceCard, ServiceGridItem } from './types.ts';

export const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

export const CrossIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

export const NAV_LINKS = ['About us', 'Services', 'Resources', 'Blogs & Guides', 'Partner with us', 'Contact us'];

export const WHY_CHOOSE_US_POINTS: string[] = [
    "Fast & Hassle-Free Registrations",
    "Expert Guidance & Support",
    "Transparent Pricing",
    "PAN India professional Expertise"
];

export const SERVICE_TABS: string[] = ['Registrations', 'Compliance', 'IPR', 'Taxation', 'Consultation', 'Environmental'];

export const SERVICES_CARDS: { [key: string]: ServiceCard[] } = {
    Registrations: [
        { 
            icon: <IconPlaceholder className="h-10 w-10 text-brand-primary" />, 
            title: "Company Registration", 
            description: "Start your business with the right legal structure. We handle all paperwork." 
        },
        { 
            icon: <IconPlaceholder className="h-10 w-10 text-brand-primary" />, 
            title: "GST Registration", 
            description: "Get your Goods and Services Tax number quickly and efficiently." 
        },
        { 
            icon: <IconPlaceholder className="h-10 w-10 text-brand-primary" />, 
            title: "Import Export Code", 
            description: "Obtain your IEC to start your international trade business." 
        }
    ],
    IPR: [
        { 
            icon: <IconPlaceholder className="h-10 w-10 text-yellow-500" />, 
            title: "Trademark Registration", 
            description: "File your trademark with expert support and secure your brand name today." 
        },
        { 
            icon: <IconPlaceholder className="h-10 w-10 text-green-500" />, 
            title: "Copyright Registration", 
            description: "Protect your original content and ideas by filing for copyright in your name." 
        },
        { 
            icon: <IconPlaceholder className="h-10 w-10 text-blue-500" />, 
            title: "Patent Registration", 
            description: "Secure your innovation with complete patent registration support." 
        }
    ],
    Compliance: [
        { 
            icon: <IconPlaceholder className="h-10 w-10 text-brand-primary" />, 
            title: "Annual Compliance", 
            description: "Stay compliant with all regulatory filings for your company." 
        },
        { 
            icon: <IconPlaceholder className="h-10 w-10 text-brand-primary" />, 
            title: "Bookkeeping", 
            description: "Maintain accurate financial records with our expert bookkeeping services." 
        }
    ],
    Taxation: [],
    Consultation: [],
    Environmental: []
};

export const SERVICES_GRID_ITEMS: ServiceGridItem[] = [
    { image: "https://picsum.photos/seed/gift/600/400", title: "GIFT City IFSC", description: "Offering a range of services including Transaction Compliances, Entity Setup and more." },
    { image: "https://picsum.photos/seed/equity/600/400", title: "Debt & Equity Funding" },
    { image: "https://picsum.photos/seed/entry/600/400", title: "India Entry Advisory" },
    { image: "https://picsum.photos/seed/esg/600/400", title: "Sustainability" },
    { image: "https://picsum.photos/seed/risk/600/400", title: "Risk Assurance" },
];

export const PROCESS_STEPS: { title: string; description: string }[] = [
    { title: "Share your idea", description: "to get a Consultation" },
    { title: "Get registered", description: "to obtain a Legal Identity" },
    { title: "Stay compliant", description: "and Focus on growth" },
];

export const COMPARISON_PROS: string[] = [
    "All-in-one pricing",
    "Personalized assistance",
    "End-to-end Service",
    "Simplified process",
];

export const COMPARISON_CONS: string[] = [
    "Pay for Each task",
    "No Single Point of Contact",
    "Limited Service Scope",
    "Unclear instructions",
];

export const PARTNERS: { name: string; logo: string }[] = [
    { name: "AMD", logo: "https://upload.wikimedia.org/wikipedia/commons/7/7c/AMD_Logo.svg" },
    { name: "Slack", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg" },
    { name: "Freshworks", logo: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Freshworks_logo.svg" },
    { name: "HDFC Bank", logo: "https://upload.wikimedia.org/wikipedia/commons/2/25/HDFC_Bank_Logo.svg" },
    { name: "ICICI Bank", logo: "https://upload.wikimedia.org/wikipedia/commons/1/12/ICICI_Bank_Logo.svg" },
];

// FIX: Added missing AUTHORITIES constant required by AuthoritiesCarousel.tsx
export const AUTHORITIES: { name: string; logo: string }[] = [
    { name: "Ministry of Corporate Affairs", logo: "https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" },
    { name: "GSTN", logo: "https://upload.wikimedia.org/wikipedia/en/5/54/Goods_and_Services_Tax_Network_logo.svg" },
    { name: "Income Tax Department", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d3/Seal_of_the_Income_Tax_Department_of_India.svg" },
    { name: "FSSAI", logo: "https://upload.wikimedia.org/wikipedia/en/f/f7/FSSAI_logo.svg" },
    { name: "MSME", logo: "https://upload.wikimedia.org/wikipedia/commons/6/60/MSME_logo.svg" },
    { name: "DPIIT", logo: "https://upload.wikimedia.org/wikipedia/commons/7/75/Department_for_Promotion_of_Industry_and_Internal_Trade_logo.svg" }
];

function IconPlaceholder({ className }: { className: string }) {
    return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C6.095 4.01 5.25 4.973 5.25 6.108V18.75c0 1.243.87 2.25 1.969 2.25H18A2.25 2.25 0 0020.25 18.75V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08" />
        </svg>
    );
}
    