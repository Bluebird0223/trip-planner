'use client'

import { useState } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { Hotel, Utensils, Car, Compass, Plane, IndianRupee, TrendingUp, Download } from 'lucide-react'
import { Button } from './ui/Button'

interface ExpenseBreakdownProps {
    budget: number
}

interface ExpenseData {
    name: string
    value: number
    color: string
    icon: React.ElementType
    description: string
}

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
    }).format(amount)
}

const CustomTooltip = ({ active, payload, budget }: { active?: boolean; payload?: Array<{ payload: ExpenseData }>; budget: number }) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload
        return (
            <div className="glass-card p-4 rounded-xl border border-white/10 backdrop-blur-xl">
                <div className="flex items-center gap-2 mb-2">
                    <div className="p-1.5 rounded-lg" style={{ backgroundColor: `${data.color}20` }}>
                        <data.icon className="h-4 w-4" style={{ color: data.color }} />
                    </div>
                    <p className="font-semibold text-white">{data.name}</p>
                </div>
                <p className="text-sm font-bold gradient-text">
                    {formatCurrency(data.value)}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                    {((data.value / budget) * 100).toFixed(0)}% of budget
                </p>
                <p className="text-xs text-gray-400 mt-2">
                    {data.description}
                </p>
            </div>
        )
    }
    return null
}

const CustomLegend = ({ payload, onMouseEnter, onMouseLeave }: { payload?: Array<{ color: string; value: string }>; onMouseEnter: (index: number) => void; onMouseLeave: () => void }) => {
    return (
        <div className="flex flex-wrap justify-center gap-3 mt-4">
            {payload?.map((entry, index) => (
                <div
                    key={`legend-${index}`}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5"
                    onMouseEnter={() => onMouseEnter(index)}
                    onMouseLeave={() => onMouseLeave()}
                >
                    <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: entry.color }}
                    />
                    <span className="text-xs text-gray-300">{entry.value}</span>
                </div>
            ))}
        </div>
    )
}

const ActiveShape = (props: any) => { // eslint-disable-line @typescript-eslint/no-explicit-any
    const { cx, cy, outerRadius, startAngle, endAngle, fill } = props
    return (
        <g>
            <path
                d={`
              M ${cx} ${cy - outerRadius}
              A ${outerRadius + 10} ${outerRadius + 10} 0 0 1 ${cx} ${cy + outerRadius + 10}
              A ${outerRadius + 10} ${outerRadius + 10} 0 0 1 ${cx} ${cy - outerRadius}
            `}
                fill={fill}
                fillOpacity="0.2"
            />
            <path
                d={`
              M ${cx + (outerRadius + 5) * Math.cos(startAngle * Math.PI / 180)} ${cy + (outerRadius + 5) * Math.sin(startAngle * Math.PI / 180)}
              A ${outerRadius + 5} ${outerRadius + 5} 0 ${endAngle - startAngle > 180 ? 1 : 0} 1 ${cx + (outerRadius + 5) * Math.cos(endAngle * Math.PI / 180)} ${cy + (outerRadius + 5) * Math.sin(endAngle * Math.PI / 180)}
              L ${cx + outerRadius * Math.cos(endAngle * Math.PI / 180)} ${cy + outerRadius * Math.sin(endAngle * Math.PI / 180)}
              A ${outerRadius} ${outerRadius} 0 ${endAngle - startAngle > 180 ? 1 : 0} 0 ${cx + outerRadius * Math.cos(startAngle * Math.PI / 180)} ${cy + outerRadius * Math.sin(startAngle * Math.PI / 180)}
              Z
            `}
                fill={fill}
            />
        </g>
    )
}

export default function ExpenseBreakdown({ budget }: ExpenseBreakdownProps) {
    const [activeIndex, setActiveIndex] = useState(0)
    const [viewMode, setViewMode] = useState<'chart' | 'list'>('chart')

    const calculateExpenses = (totalBudget: number): ExpenseData[] => {
        let distribution: ExpenseData[]

        if (totalBudget <= 10000) {
            distribution = [
                {
                    name: 'Accommodation',
                    value: totalBudget * 0.3,
                    color: '#6366f1',
                    icon: Hotel,
                    description: 'Hostels, budget hotels, homestays'
                },
                {
                    name: 'Food & Drinks',
                    value: totalBudget * 0.4,
                    color: '#a855f7',
                    icon: Utensils,
                    description: 'Local eateries, street food, cafes'
                },
                {
                    name: 'Transport',
                    value: totalBudget * 0.2,
                    color: '#ec4899',
                    icon: Car,
                    description: 'Local transport, buses, metro'
                },
                {
                    name: 'Activities',
                    value: totalBudget * 0.1,
                    color: '#10b981',
                    icon: Compass,
                    description: 'Entry fees, tours, experiences'
                },
            ]
        } else if (totalBudget <= 30000) {
            distribution = [
                {
                    name: 'Accommodation',
                    value: totalBudget * 0.35,
                    color: '#6366f1',
                    icon: Hotel,
                    description: '3-star hotels, resorts, boutique stays'
                },
                {
                    name: 'Food & Drinks',
                    value: totalBudget * 0.3,
                    color: '#a855f7',
                    icon: Utensils,
                    description: 'Restaurants, fine dining, bars'
                },
                {
                    name: 'Transport',
                    value: totalBudget * 0.2,
                    color: '#ec4899',
                    icon: Plane,
                    description: 'Flights, taxis, car rentals'
                },
                {
                    name: 'Activities',
                    value: totalBudget * 0.15,
                    color: '#10b981',
                    icon: Compass,
                    description: 'Adventure sports, guided tours'
                },
            ]
        } else {
            distribution = [
                {
                    name: 'Accommodation',
                    value: totalBudget * 0.4,
                    color: '#6366f1',
                    icon: Hotel,
                    description: '5-star hotels, luxury resorts, villas'
                },
                {
                    name: 'Food & Drinks',
                    value: totalBudget * 0.25,
                    color: '#a855f7',
                    icon: Utensils,
                    description: 'Fine dining, premium restaurants, bars'
                },
                {
                    name: 'Transport',
                    value: totalBudget * 0.2,
                    color: '#ec4899',
                    icon: Plane,
                    description: 'Business class flights, private transfers'
                },
                {
                    name: 'Activities',
                    value: totalBudget * 0.15,
                    color: '#10b981',
                    icon: Compass,
                    description: 'VIP experiences, private tours'
                },
            ]
        }

        return distribution
    }

    const getBudgetType = () => {
        if (budget <= 10000) return 'Budget'
        if (budget <= 30000) return 'Moderate'
        if (budget <= 60000) return 'Premium'
        return 'Luxury'
    }

    const expenses = calculateExpenses(budget)
    const total = expenses.reduce((sum, expense) => sum + expense.value, 0)

    const handleExport = () => {
        const dataStr = JSON.stringify({
            budget: budget,
            type: getBudgetType(),
            breakdown: expenses.map(exp => ({
                category: exp.name,
                amount: exp.value,
                percentage: ((exp.value / budget) * 100).toFixed(1) + '%',
                daily: formatCurrency(exp.value / 5)
            }))
        }, null, 2)
        const dataBlob = new Blob([dataStr], { type: 'application/json' })
        const url = URL.createObjectURL(dataBlob)
        const link = document.createElement('a')
        link.href = url
        link.download = `budget-breakdown-${budget}.json`
        link.click()
    }

    return (
        <div className="glass-card rounded-2xl p-6 border-l-4 border-[#6366f1] hover-glow">
            {/* Same structure as before... */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="p-2 rounded-lg bg-gradient-to-br from-[#6366f1] to-[#a855f7]">
                            <IndianRupee className="h-5 w-5 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white">Budget Breakdown</h3>
                    </div>
                    <p className="text-sm text-gray-400">
                        Smart allocation for {getBudgetType().toLowerCase()} travel
                    </p>
                </div>

                <div className="flex items-center gap-3 mt-4 md:mt-0">
                    <div className="flex rounded-lg bg-white/5 p-1">
                        <button
                            onClick={() => setViewMode('chart')}
                            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'chart'
                                ? 'bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white'
                                : 'text-gray-400 hover:text-white'}`}
                        >
                            Chart
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${viewMode === 'list'
                                ? 'bg-gradient-to-r from-[#6366f1] to-[#a855f7] text-white'
                                : 'text-gray-400 hover:text-white'}`}
                        >
                            List
                        </button>
                    </div>

                    <Button
                        onClick={handleExport}
                        variant="outline"
                        size="sm"
                        className="border-white/10 bg-white/5 hover:bg-white/10"
                    >
                        <Download className="h-4 w-4 mr-2" />
                        Export
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {viewMode === 'chart' ? (
                    <div className="space-y-6">
                        <div className="h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={expenses}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={2}
                                        dataKey="value"
                                        activeIndex={activeIndex}
                                        onMouseEnter={(_, index) => setActiveIndex(index)}
                                        activeShape={ActiveShape}
                                    >
                                        {expenses.map((entry, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={entry.color}
                                                stroke="#0a0a0c"
                                                strokeWidth={2}
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip content={<CustomTooltip budget={budget} />} />
                                    <Legend content={<CustomLegend onMouseEnter={setActiveIndex} onMouseLeave={() => setActiveIndex(0)} />} />
                                    <text
                                        x="50%"
                                        y="40%"
                                        textAnchor="middle"
                                        dominantBaseline="middle"
                                        className="text-2xl font-bold fill-white"
                                    >
                                        {formatCurrency(total)}
                                    </text>
                                    <text
                                        x="50%"
                                        y="50%"
                                        textAnchor="middle"
                                        dominantBaseline="middle"
                                        className="text-sm fill-gray-400"
                                    >
                                        Total Budget
                                    </text>
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {expenses.map((expense, index) => {
                            const Icon = expense.icon
                            const percentage = (expense.value / budget) * 100

                            return (
                                <div
                                    key={expense.name}
                                    className="glass-card p-4 rounded-xl border border-white/5 hover:border-white/10 transition-all cursor-pointer"
                                    onMouseEnter={() => setActiveIndex(index)}
                                    onMouseLeave={() => setActiveIndex(0)}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className="p-2 rounded-lg"
                                                style={{ backgroundColor: `${expense.color}20` }}
                                            >
                                                <Icon className="h-5 w-5" style={{ color: expense.color }} />
                                            </div>
                                            <div>
                                                <h4 className="font-medium text-white">{expense.name}</h4>
                                                <p className="text-xs text-gray-400">{expense.description}</p>
                                            </div>
                                        </div>

                                        <div className="text-right">
                                            <p className="font-bold gradient-text">{formatCurrency(expense.value)}</p>
                                            <p className="text-xs text-gray-400">{percentage.toFixed(0)}% of budget</p>
                                        </div>
                                    </div>
                                    <div className="mt-3">
                                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                                            <span>0%</span>
                                            <span>{percentage.toFixed(0)}%</span>
                                            <span>100%</span>
                                        </div>
                                        <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                                            <div
                                                className="h-full rounded-full transition-all duration-500"
                                                style={{
                                                    width: `${percentage}%`,
                                                    background: `linear-gradient(90deg, ${expense.color} 0%, ${expense.color}80 100%)`
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}

                <div className="space-y-6">
                    <div className="glass-card p-5 rounded-xl">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="font-bold text-white">Daily Budget</h4>
                            <TrendingUp className="h-5 w-5 text-[#10b981]" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-3 rounded-lg bg-white/5">
                                <p className="text-sm text-gray-400">Per Day</p>
                                <p className="text-xl font-bold text-white">
                                    {formatCurrency(budget / 5)}
                                </p>
                            </div>
                            <div className="text-center p-3 rounded-lg bg-white/5">
                                <p className="text-sm text-gray-400">Trip Duration</p>
                                <p className="text-xl font-bold text-white">
                                    {budget <= 10000 ? '2-3' : budget <= 30000 ? '4-5' : '6-7'} days
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card p-5 rounded-xl border border-[#6366f1]/20">
                        <h4 className="font-bold text-white mb-4">💰 Money Saving Tips</h4>
                        <ul className="space-y-3">
                            {budget <= 10000 ? (
                                <>
                                    <li className="flex items-start gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#a855f7] mt-1.5" />
                                        <span className="text-sm text-gray-300">Travel during off-season for 30% lower prices</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-[#a855f7] mt-1.5" />
                                        <span className="text-sm text-gray-300">Use public transport instead of taxis</span>
                                    </li>
                                </>
                            ) : (
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#a855f7] mt-1.5" />
                                    <span className="text-sm text-gray-300">Book flights 2-3 months in advance</span>
                                </li>
                            )}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}
