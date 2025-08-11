import Link from 'next/link'

export default function EventManagerPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Gestionnaire d'événements
        </h1>
        <Link 
          href="/event_manager/create" 
          className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          Créer un événement
        </Link>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Liste des événements</h2>
        <div className="text-gray-500 text-center py-8">
          <p>Aucun événement pour le moment</p>
          <p className="text-sm mt-2">Cliquez sur "Créer un événement" pour commencer</p>
        </div>
      </div>
    </div>
  )
}
