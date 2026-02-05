'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { IndianRupee, MapPin, Search } from 'lucide-react'
import { Button } from './ui/Button'

export default function BudgetSlider() {
    const [budget, setBudget] = useState(20000)
    const router = useRouter()

    const handleSearch = () => {
        router.push(`/budget/${budget}`)
    }

    const getBudgetLabel = (val: number) => {
        if (val <= 10000) return 'Economy'
        if (val <= 30000) return 'Comfort'
        if (val <= 60000) return 'Premium'
        return 'Luxury'
    }

    return (
        <div className="w-full max-w-4xl mx-auto">
            <div className="glass-card rounded-[2.5rem] p-4 md:p-8 backdrop-blur-2xl border-white/10 shadow-[0_0_50px_rgba(99,102,241,0.15)]">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">

                    {/* Location Input (Visual) */}
                    <div className="md:col-span-4 relative group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                            <MapPin className="h-5 w-5 text-[#6366f1] group-focus-within:text-[#a855f7] transition-colors" />
                        </div>
                        <input
                            type="text"
                            placeholder="Where to next?"
                            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6366f1]/50 focus:border-[#6366f1]/50 transition-all font-medium"
                        />
                    </div>

                    {/* Slider Section */}
                    <div className="md:col-span-5 px-2">
                        <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                                <IndianRupee className="h-4 w-4 text-[#a855f7]" />
                                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Budget</span>
                            </div>
                            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6366f1]/20 border border-[#6366f1]/20">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#6366f1] animate-pulse" />
                                <span className="text-xs font-black text-[#6366f1] uppercase">{getBudgetLabel(budget)}</span>
                            </div>
                        </div>

                        <div className="relative pt-1">
                            <input
                                type="range"
                                min="5000"
                                max="100000"
                                step="5000"
                                value={budget}
                                onChange={(e) => setBudget(parseInt(e.target.value))}
                                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#6366f1]"
                            />
                            <div className="flex justify-between text-[10px] text-gray-600 font-bold mt-2 uppercase tracking-tighter">
                                <span>₹5k</span>
                                <span>₹25k</span>
                                <span>₹50k</span>
                                <span>₹100k+</span>
                            </div>
                        </div>
                    </div>

                    {/* CTA Button */}
                    <div className="md:col-span-3">
                        <Button
                            onClick={handleSearch}
                            className="w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest shadow-[0_10px_20px_rgba(99,102,241,0.3)] hover:shadow-[0_15px_30px_rgba(99,102,241,0.5)]"
                        >
                            <Search className="h-4 w-4 mr-2 stroke-[3px]" />
                            Explore
                        </Button>
                    </div>
                </div>

                {/* Display Current Budget */}
                <div className="mt-8 text-center">
                    <div className="inline-flex flex-col items-center">
                        <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.3em] mb-1">Estimated Spending</p>
                        <div className="relative group">
                            <h2 className="text-5xl md:text-6xl font-black text-white tracking-tighter transition-all duration-300 group-hover:scale-105">
                                ₹{budget.toLocaleString('en-IN')}
                            </h2>
                            <div className="absolute -inset-2 bg-gradient-to-r from-[#6366f1] to-[#a855f7] opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500 rounded-full" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Filter Pill Options */}
            <div className="flex flex-wrap justify-center gap-3 mt-8">
                {['Mountains', 'Beaches', 'Adventure', 'Cultural', 'Solo Travel'].map((tag) => (
                    <button
                        key={tag}
                        className="px-6 py-2.5 rounded-full bg-white/5 border border-white/5 text-gray-400 text-xs font-bold hover:bg-white/10 hover:text-white hover:border-white/20 transition-all active:scale-95"
                    >
                        {tag}
                    </button>
                ))}
            </div>
        </div>
    )
}
