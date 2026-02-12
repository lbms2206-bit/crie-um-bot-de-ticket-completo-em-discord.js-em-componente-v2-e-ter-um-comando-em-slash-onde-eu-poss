export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-neutral-900 via-neutral-800 to-neutral-900 flex items-center justify-center p-4">
      <div className="text-center space-y-6 max-w-2xl">
        <h1 className="text-5xl md:text-7xl font-bold text-white">
          Bem-vindo! 👋
        </h1>
        <p className="text-xl md:text-2xl text-neutral-300">
          Sua aplicação Next.js está funcionando perfeitamente
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-6 hover:border-neutral-600 transition-colors">
            <h2 className="text-lg font-semibold text-white mb-2">⚡ Rápido</h2>
            <p className="text-neutral-400 text-sm">Construído com Next.js 16</p>
          </div>
          <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-6 hover:border-neutral-600 transition-colors">
            <h2 className="text-lg font-semibold text-white mb-2">🎨 Estilizado</h2>
            <p className="text-neutral-400 text-sm">Tailwind CSS 4 pronto</p>
          </div>
          <div className="bg-neutral-800 border border-neutral-700 rounded-lg p-6 hover:border-neutral-600 transition-colors">
            <h2 className="text-lg font-semibold text-white mb-2">🔒 Seguro</h2>
            <p className="text-neutral-400 text-sm">TypeScript strict mode</p>
          </div>
        </div>
        <p className="text-neutral-500 text-sm mt-8">
          Edite <code className="bg-neutral-800 px-2 py-1 rounded">src/app/page.tsx</code> para começar
        </p>
      </div>
    </main>
  );
}
