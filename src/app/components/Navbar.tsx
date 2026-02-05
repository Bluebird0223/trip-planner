'use client' // Required for useState

import { useState } from 'react'
import Link from 'next/link'
import { Menu, Sparkles, X, ChevronRight } from 'lucide-react'

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Destinations', href: '#destinations' },
        { name: 'How It Works', href: '#how-it-works' },
    ]

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#0a0a0c]/80 backdrop-blur-xl">
            <div className="container mx-auto px-6">
                <div className="flex h-20 items-center justify-between">

                    {/* Logo Section */}
                    <div className="flex items-center gap-2">
                        <Link href="/" className="flex items-center gap-2 group">
                            <span className="text-2xl font-bold tracking-tighter text-white">
                                Maya<span className="font-medium text-[#6366f1]">mii</span>
                            </span>
                        </Link>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-all duration-200"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-4">
                        <Link
                            href="/signin"
                            className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                        >
                            Sign In
                        </Link>

                        <Link
                            href="/create"
                            className="hidden sm:flex items-center gap-2 bg-gradient-to-tr from-[#6366f1] to-[#a855f7] text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:-translate-y-0.5 transition-all"
                        >
                            <Sparkles className="h-4 w-4" />
                            Plan a Trip
                        </Link>

                        {/* Mobile Menu Toggle Button */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="p-2 text-white md:hidden bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all active:scale-95"
                        >
                            {isOpen ? <X className="h-6 w-6 text-[#6366f1]" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`absolute top-full left-0 w-full bg-[#0a0a0c] border-b border-white/5 transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'}`}>
                <div className="flex flex-col p-6 gap-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="flex items-center justify-between p-4 rounded-2xl bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 transition-all border border-transparent hover:border-white/10"
                        >
                            <span className="font-medium">{link.name}</span>
                            <ChevronRight className="h-4 w-4 text-[#6366f1]" />
                        </Link>
                    ))}

                    <div className="h-[1px] bg-white/5 my-2" />

                    <Link
                        href="/create"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white p-4 rounded-2xl font-bold"
                    >
                        <Sparkles className="h-5 w-5" />
                        Start Planning
                    </Link>
                </div>
            </div>

            {/* Indigo Glow Line */}
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#6366f1]/50 to-transparent" />
        </nav>
    )
}