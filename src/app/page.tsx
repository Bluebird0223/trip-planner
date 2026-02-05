import BudgetSlider from './components/BudgetSlider'
import { Sparkles, Globe, Shield, Zap } from 'lucide-react'

export default function Home() {
    const features = [
        {
            icon: Globe,
            title: 'Global Reach',
            description: 'Explore local gems or international wonders, all filtered by your budget.'
        },
        {
            icon: Shield,
            title: 'Smart Estimates',
            description: 'Get realistic expense breakdowns for accommodation, food, and activities.'
        },
        {
            icon: Zap,
            title: 'AI Magic',
            description: 'Personalized recommendations that match your travel style and wallet.'
        }
    ]

    const trendingDestinations = [
        { name: 'Bali', price: '₹45k+', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400' },
        { name: 'Goa', price: '₹15k+', image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400' },
        { name: 'Paris', price: '₹85k+', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400' }
    ]

    return (
        <div className="space-y-24 pb-20">
            {/* Hero Section */}
            <section className="relative pt-12 text-center space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md animate-fade-in">
                    <Sparkles className="h-4 w-4 text-[#6366f1]" />
                    <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">Next-Gen Travel Planner</span>
                </div>

                <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9]">
                    Travel Without <br />
                    <span className="gradient-text italic">Limits.</span>
                </h1>

                <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl font-medium leading-relaxed">
                    Simply slide to set your budget and let our AI curate the perfect experience,
                    complete with hidden gems and realistic cost breakdowns.
                </p>

                <BudgetSlider />
            </section>

            {/* Features Section */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/5">
                {features.map((feature, i) => (
                    <div key={i} className="glass-card p-8 rounded-3xl group hover-glow transition-all">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#6366f1] to-[#a855f7] flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                            <feature.icon className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                        <p className="text-gray-400 leading-relaxed text-sm">{feature.description}</p>
                    </div>
                ))}
            </section>

            {/* Trending Section */}
            <section className="space-y-8">
                <div className="flex items-end justify-between">
                    <div>
                        <h2 className="text-4xl font-bold text-white tracking-tight">Trending Now</h2>
                        <p className="text-gray-500 mt-2 font-medium">Most searched destinations this week</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {trendingDestinations.map((dest, i) => (
                        <div key={i} className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer">
                            <img
                                src={dest.image}
                                alt={dest.name}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                                <div>
                                    <h4 className="text-2xl font-black text-white leading-none">{dest.name}</h4>
                                    <p className="text-[#6366f1] text-xs font-bold mt-2 uppercase tracking-widest">Starting from {dest.price}</p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/10 flex items-center justify-center text-white group-hover:bg-[#6366f1] transition-all">
                                    <Sparkles className="h-4 w-4" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}
