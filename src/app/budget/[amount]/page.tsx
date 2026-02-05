'use client'

import { useState, useMemo } from 'react'
import { useParams } from 'next/navigation'
import TripCard from '../../components/TripCard'
import ExpenseBreakdown from '../../components/ExpenseBreakdown'
import { Button } from '../../components/ui/Button'
import { Filter, ArrowLeft, Share2, Sparkles, ChevronDown } from 'lucide-react'
import Link from 'next/link'

interface Trip {
    id: number
    title: string
    location: string
    type: 'local' | 'domestic' | 'international'
    image: string
    budget: string
    duration: string
    rating: number
    tags: string[]
    description: string
}

const tripsData: Record<string, Trip[]> = {
    '10000': [
        {
            id: 1,
            title: 'Local Heritage Tour',
            location: 'Your City',
            type: 'local',
            image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=800',
            budget: '₹5,000 - ₹8,000',
            duration: '2D/1N',
            rating: 4.5,
            tags: ['Heritage', 'Cultural', 'Budget'],
            description: 'Explore hidden gems and cultural heritage in your own city'
        }
    ],
    '20000': [
        {
            id: 2,
            title: 'Goa Beach Getaway',
            location: 'Goa, India',
            type: 'domestic',
            image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800',
            budget: '₹15,000 - ₹25,000',
            duration: '4D/3N',
            rating: 4.7,
            tags: ['Beach', 'Nightlife', 'Luxury'],
            description: 'Perfect beach vacation with water sports and vibrant nightlife'
        },
        {
            id: 3,
            title: 'Rishikesh Adventure',
            location: 'Rishikesh, India',
            type: 'domestic',
            image: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=800',
            budget: '₹18,000 - ₹22,000',
            duration: '3D/2N',
            rating: 4.6,
            tags: ['Adventure', 'Yoga', 'Nature'],
            description: 'River rafting and yoga retreat in spiritual capital'
        }
    ],
    '50000': [
        {
            id: 4,
            title: 'Bali Paradise',
            location: 'Bali, Indonesia',
            type: 'international',
            image: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=800',
            budget: '₹45,000 - ₹55,000',
            duration: '6D/5N',
            rating: 4.9,
            tags: ['Luxury', 'Beach', 'International'],
            description: 'Tropical paradise with luxury villas and private beaches'
        }
    ]
}

export default function BudgetPage() {
    const params = useParams()
    const amount = params.amount as string
    const [filter, setFilter] = useState('all')
    const [showFilters, setShowFilters] = useState(false)

    const budget = parseInt(amount)

    const trips = useMemo(() => {
        if (budget <= 10000) {
            return tripsData['10000']
        } else if (budget <= 30000) {
            return [...tripsData['20000'], ...tripsData['10000']]
        } else {
            return [...tripsData['50000'], ...tripsData['20000']]
        }
    }, [budget])

    const formatCurrency = (val: string) => {
        const num = parseInt(val)
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0,
        }).format(num)
    }

    const filteredTrips = filter === 'all'
        ? trips
        : trips.filter(trip => trip.type === filter)

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Link href="/">
                        <Button variant="ghost" size="sm" className="group border-white/10 bg-white/5">
                            <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
                            Back
                        </Button>
                    </Link>
                    <div>
                        <div className="flex items-center gap-2">
                            <Sparkles className="h-5 w-5 text-[#a855f7]" />
                            <h1 className="text-3xl font-bold text-white">
                                Trips Within <span className="gradient-text">{formatCurrency(amount)}</span>
                            </h1>
                        </div>
                        <p className="text-gray-400 mt-1">
                            {filteredTrips.length} destinations found matching your budget
                        </p>
                    </div>
                </div>
                <Button variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Results
                </Button>
            </div>

            <div className="space-y-4">
                <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center gap-2 text-sm font-medium text-gray-300 hover:text-white md:hidden"
                >
                    <Filter className="h-4 w-4" />
                    Filter Results
                    <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                </button>

                <div className={`flex flex-wrap gap-2 ${showFilters ? 'flex' : 'hidden md:flex'}`}>
                    {[
                        { id: 'all', label: 'All Trips', gradient: 'from-[#6366f1] to-[#a855f7]' },
                        { id: 'local', label: 'Local', gradient: 'from-green-500 to-emerald-500' },
                        { id: 'domestic', label: 'Domestic', gradient: 'from-blue-500 to-indigo-500' },
                        { id: 'international', label: 'International', gradient: 'from-purple-500 to-pink-500' }
                    ].map((filterItem) => (
                        <button
                            key={filterItem.id}
                            onClick={() => setFilter(filterItem.id)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${filter === filterItem.id
                                ? `bg-gradient-to-r ${filterItem.gradient} text-white shadow-lg`
                                : 'bg-white/5 text-gray-300 hover:bg-white/10'}`}
                        >
                            {filterItem.label}
                        </button>
                    ))}
                </div>
            </div>

            <ExpenseBreakdown budget={budget} />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTrips.map((trip) => (
                    <TripCard key={trip.id} trip={trip} />
                ))}
            </div>
        </div>
    )
}
