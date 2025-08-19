export default function Home() {
  return (
    <div className="min-h-screen bg-blue-50 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-4">
          ¡Tailwind CSS está funcionando!
        </h1>
        <p className="text-lg text-gray-700 mb-6">
          Los estilos se están aplicando correctamente.
        </p>
        <div className="bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-green-600 transition-colors">
          Botón de prueba
        </div>
      </div>
    </div>
  );
}
