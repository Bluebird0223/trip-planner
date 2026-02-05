import { Facebook, Twitter, Instagram, Youtube, Send } from 'lucide-react'
import Link from 'next/link'

export default function Footer() {
    return (
        // Using the same Obsidian background as the Navbar for consistency
        <footer className="relative mt-20 bg-[#0a0a0c] text-white overflow-hidden">
            {/* Subtle Gradient Top Border */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#6366f1]/50 to-transparent" />

            <div className="container mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">

                    {/* Brand Section */}
                    <div className="md:col-span-4">
                        <h3 className="text-2xl font-bold tracking-tighter text-white">
                            Maya<span className="font-medium text-[#6366f1]">mii</span>
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
                            Redefining the art of exploration. We match your wanderlust with curated destinations that fit your lifestyle and budget.
                        </p>
                        <div className="flex gap-5 mt-6">
                            {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                                <a key={i} href="#" className="text-gray-500 hover:text-[#a855f7] transition-colors">
                                    <Icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Sections */}
                    <div className="md:col-span-2">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Explore</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                            <li><Link href="/#destinations" className="hover:text-white transition-colors">Destinations</Link></li>
                            <li><Link href="/blog" className="hover:text-white transition-colors">Travel Blog</Link></li>
                        </ul>
                    </div>

                    <div className="md:col-span-2">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Support</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link href="/faq" className="hover:text-white transition-colors">Help Center</Link></li>
                            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter Section - Adds a "Rich" look */}
                    <div className="md:col-span-4">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-6">Get Travel Deals</h4>
                        <p className="text-gray-400 text-sm mb-4">Join 5,000+ travelers getting weekly updates.</p>
                        <div className="relative group">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="w-full bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-[#6366f1] transition-all"
                            />
                            <button className="absolute right-1.5 top-1.5 bg-[#6366f1] p-2 rounded-full hover:bg-[#a855f7] transition-all">
                                <Send className="h-4 w-4 text-white" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 uppercase tracking-widest">
                    <p>&copy; {new Date().getFullYear()} TripPlanner Inc.</p>
                    <div className="flex gap-8">
                        <span className="cursor-pointer hover:text-white transition-colors">Designed for Dreamers</span>
                        <span className="cursor-pointer hover:text-white transition-colors">Global Citizen</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}