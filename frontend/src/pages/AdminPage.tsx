import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

// Mock initial data
const INITIAL_DATA = [
    { name: 'Juan Pérez', votos: 0 },
    { name: 'Carlos López', votos: 0 },
    { name: 'Miguel Ángel', votos: 0 },
    { name: 'David Ruiz', votos: 0 },
]

export default function AdminPage() {
    const [data, setData] = useState(INITIAL_DATA)
    const [totalVotos, setTotalVotos] = useState(0)

    // Simulate real-time updates
    useEffect(() => {
        const interval = setInterval(() => {
            setData(prev => prev.map(item => ({
                ...item,
                votos: item.votos + Math.floor(Math.random() * 5) // Simulate incoming votes
            })))
        }, 2000)

        return () => clearInterval(interval)
    }, [])

    useEffect(() => {
        setTotalVotos(data.reduce((acc, curr) => acc + curr.votos, 0))
    }, [data])

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Centro de Mando Electoral</h1>
                    <p className="text-gray-400">Monitoreo en Tiempo Real</p>
                </div>
                <div className="text-right">
                    <div className="text-4xl font-mono font-bold text-blue-400">{totalVotos}</div>
                    <div className="text-sm text-gray-500">VOTOS TOTALES</div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-2 bg-gray-800 border-gray-700">
                    <CardHeader>
                        <CardTitle className="text-white">Resultados en Vivo</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                                <XAxis type="number" stroke="#9CA3AF" />
                                <YAxis dataKey="name" type="category" stroke="#9CA3AF" width={100} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1F2937', border: 'none' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Bar dataKey="votos" fill="#3B82F6" radius={[0, 4, 4, 0]}>
                                    {data.map((_, index) => (
                                        <Cell key={`cell-${index}`} fill={index === 0 ? '#10B981' : '#3B82F6'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <div className="space-y-4">
                    <Card className="bg-gray-800 border-gray-700">
                        <CardHeader>
                            <CardTitle className="text-white">Estado del Sistema</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-400">Base de Datos</span>
                                    <span className="text-green-400 font-mono">ONLINE</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-400">Worker Queue</span>
                                    <span className="text-blue-400 font-mono">PROCESSING</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-400">Latencia</span>
                                    <span className="text-yellow-400 font-mono">45ms</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="bg-gray-800 border-gray-700">
                        <CardHeader>
                            <CardTitle className="text-white">Proyección</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="text-center py-4">
                                <div className="text-5xl font-bold text-white mb-2">
                                    {((data[0]?.votos / (totalVotos || 1)) * 100).toFixed(1)}%
                                </div>
                                <div className="text-gray-400">Líder Actual</div>
                                <div className="mt-4 w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                                    <div
                                        className="bg-green-500 h-full transition-all duration-500"
                                        style={{ width: `${(data[0]?.votos / (totalVotos || 1)) * 100}%` }}
                                    />
                                </div>
                                <div className="flex justify-between text-xs text-gray-500 mt-1">
                                    <span>0%</span>
                                    <span>Meta: 75%</span>
                                    <span>100%</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
