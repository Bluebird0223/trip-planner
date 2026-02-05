'use client'

import { useEffect, useState } from 'react'

export function StarsBackground() {
    const [stars, setStars] = useState<Array<{ x: number; y: number; size: number; duration: string; opacity: number }>>([])

    useEffect(() => {
        const generateStars = () => {
            const newStars = []
            for (let i = 0; i < 100; i++) {
                newStars.push({
                    x: Math.random() * 100,
                    y: Math.random() * 100,
                    size: Math.random() * 2,
                    duration: `${Math.random() * 3 + 2}s`,
                    opacity: Math.random() * 0.5 + 0.2,
                })
            }
            setStars(newStars)
        }

        generateStars()
    }, [])

    return (
        <div className="fixed inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0c] via-[#131317] to-[#0a0a0c]" />
            {stars.map((star, i) => (
                <div
                    key={i}
                    className="absolute rounded-full bg-white animate-pulse"
                    style={{
                        left: `${star.x}%`,
                        top: `${star.y}%`,
                        width: `${star.size}px`,
                        height: `${star.size}px`,
                        animationDuration: star.duration,
                        opacity: star.opacity,
                    }}
                />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/20" />
        </div>
    )
}