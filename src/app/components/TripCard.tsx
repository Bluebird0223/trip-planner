import { MapPin, Clock, Star, ArrowRight } from 'lucide-react'
import { Button } from './ui/Button'
import Link from 'next/link'

interface TripCardProps {
    trip: {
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
}

export default function TripCard({ trip }: TripCardProps) {
    return (
        <div className="group glass-card rounded-2xl overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-500 hover:-translate-y-1">
            {/* Image Section */}
            <div className="relative h-56 overflow-hidden">
                <img
                    src={trip.image}
                    alt={trip.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent opacity-60" />

                {/* Badge */}
                <div className="absolute top-4 left-4 flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-white shadow-lg backdrop-blur-md ${trip.type === 'local' ? 'bg-green-500/80' :
                            trip.type === 'domestic' ? 'bg-blue-500/80' : 'bg-purple-500/80'
                        }`}>
                        {trip.type}
                    </span>
                </div>

                {/* Rating */}
                <div className="absolute top-4 right-4 px-2 py-1 bg-black/40 backdrop-blur-md rounded-lg flex items-center gap-1 border border-white/10">
                    <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-bold text-white">{trip.rating}</span>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-6">
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-3">
                    <MapPin className="h-3.5 w-3.5 text-[#6366f1]" />
                    <span>{trip.location}</span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#6366f1] transition-colors line-clamp-1">
                    {trip.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2 leading-relaxed">
                    {trip.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {trip.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-gray-400">
                            #{tag}
                        </span>
                    ))}
                </div>

                <div className="h-[1px] w-full bg-white/5 mb-4" />

                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-0.5">Est. Budget</p>
                        <p className="text-lg font-black gradient-text">{trip.budget}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-0.5">Duration</p>
                        <div className="flex items-center gap-1.5 text-white font-medium">
                            <Clock className="h-3.5 w-3.5 text-[#a855f7]" />
                            <span>{trip.duration}</span>
                        </div>
                    </div>
                </div>

                <div className="mt-6 flex gap-3">
                    <Link href={`/destinations/${trip.title.toLowerCase().replace(/\s+/g, '-')}`} className="flex-1">
                        <Button className="w-full text-xs font-bold" size="sm">
                            View Details
                        </Button>
                    </Link>
                    <Button variant="outline" size="sm" className="w-10 h-10 p-0 rounded-lg">
                        <ArrowRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    )
}
