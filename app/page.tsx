import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Bienvenue sur Event Manager
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Gérez vos événements facilement
        </p>
        <Link 
          href="/event_manager" 
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
        >
          Accéder au gestionnaire d'événements
        </Link>
      </div>
    </div>
  )
}
