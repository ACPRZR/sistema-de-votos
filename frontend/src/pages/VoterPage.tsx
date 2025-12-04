import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, Search } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface Candidate {
    id: string
    nombre: string
    distrito_origen: string
    foto_url: string
}

export default function VoterPage() {
    const [candidates, setCandidates] = useState<Candidate[]>([])
    const [selectedCandidate, setSelectedCandidate] = useState<string | null>(null)
    const [voted, setVoted] = useState(false)
    const [searchTerm, setSearchTerm] = useState('')
    const [loading, setLoading] = useState(false)

    useEffect(() => {
        async function fetchCandidates() {
            const { data, error } = await supabase
                .from('candidatos')
                .select('*')

            if (error) {
                console.error('Error fetching candidates:', error)
            } else if (data) {
                setCandidates(data)
            }
        }

        fetchCandidates()
    }, [])

    const filteredCandidates = candidates.filter(c =>
        c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (c.distrito_origen && c.distrito_origen.toLowerCase().includes(searchTerm.toLowerCase()))
    )

    const handleVote = async () => {
        if (!selectedCandidate) return
        setLoading(true)

        try {
            // In a real app, we would validate the user's token here
            // For now, we simulate a user ID
            const fakeUserId = 'user-' + Math.random().toString(36).substr(2, 9)
            const fakeRondaId = 'ronda-1' // This should come from active round logic

            // We use the API for voting to ensure queue processing
            const response = await fetch(`${import.meta.env.VITE_API_URL}/vote`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ronda_id: fakeRondaId,
                    candidato_id: selectedCandidate,
                    usuario_id: fakeUserId
                })
            })

            if (response.ok) {
                setVoted(true)
            } else {
                alert('Error al votar')
            }
        } catch (error) {
            console.error(error)
            alert('Error de conexión')
        } finally {
            setLoading(false)
        }
    }

    if (voted) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-green-50 p-4">
                <Card className="w-full max-w-md text-center">
                    <CardHeader>
                        <div className="mx-auto bg-green-100 p-4 rounded-full mb-4">
                            <CheckCircle className="w-12 h-12 text-green-600" />
                        </div>
                        <CardTitle className="text-2xl text-green-800">¡Voto Registrado!</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-gray-600 mb-6">Su participación ha sido guardada de forma segura.</p>
                        <p className="text-sm text-gray-400">Hash: {Math.random().toString(36).substr(2, 12)}</p>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 p-4 pb-20">
            <header className="mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Elección Presidencial</h1>
                <p className="text-gray-500">Seleccione un candidato</p>
            </header>

            <div className="relative mb-6">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <input
                    type="text"
                    placeholder="Buscar candidato..."
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredCandidates.map((candidate) => (
                    <Card
                        key={candidate.id}
                        className={`cursor-pointer transition-all ${selectedCandidate === candidate.id ? 'ring-2 ring-blue-500 bg-blue-50' : 'hover:bg-white'}`}
                        onClick={() => setSelectedCandidate(candidate.id)}
                    >
                        <CardContent className="flex items-center p-4">
                            <img
                                src={candidate.foto_url || 'https://placehold.co/100'}
                                alt={candidate.nombre}
                                className="w-12 h-12 rounded-full mr-4 object-cover"
                            />
                            <div>
                                <h3 className="font-semibold text-gray-900">{candidate.nombre}</h3>
                                <p className="text-sm text-gray-500">{candidate.distrito_origen}</p>
                            </div>
                            {selectedCandidate === candidate.id && (
                                <CheckCircle className="ml-auto w-6 h-6 text-blue-600" />
                            )}
                        </CardContent>
                    </Card>
                ))}

                {filteredCandidates.length === 0 && (
                    <div className="col-span-full text-center py-10 text-gray-500">
                        No se encontraron candidatos.
                    </div>
                )}
            </div>

            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200">
                <Button
                    className="w-full h-12 text-lg"
                    disabled={!selectedCandidate || loading}
                    onClick={handleVote}
                >
                    {loading ? 'Enviando...' : 'Confirmar Voto'}
                </Button>
            </div>
        </div>
    )
}
