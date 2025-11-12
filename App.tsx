
import React from 'react';

const InfoCard: React.FC<{ icon: string; title: string; children: React.ReactNode; color: string }> = ({ icon, title, children, color }) => (
  <div className={`mt-6 p-4 bg-opacity-70 border-l-4 rounded-r-lg ${color}`}>
    <h3 className="text-xl font-bold flex items-center mb-2">
      <span className="text-2xl mr-3">{icon}</span>
      {title}
    </h3>
    <div className="pl-9 text-gray-800">
      {children}
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <main className="relative min-h-screen w-full flex items-center justify-center p-4 bg-gray-100">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0" 
        style={{ backgroundImage: "url('https://picsum.photos/seed/farm/1920/1080')", filter: 'blur(4px) brightness(0.8)' }}
      ></div>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 z-10"></div>
      
      {/* Content Card */}
      <div className="relative z-20 w-full max-w-3xl bg-white/90 backdrop-blur-sm rounded-xl shadow-2xl overflow-hidden animate-fade-in">
        <div className="p-6 sm:p-10">
          <header className="text-center">
            <h1 className="text-4xl sm:text-5xl font-extrabold text-green-800 tracking-tight">
              ADUBOS CASTELO FORTE
            </h1>
            <p className="mt-3 text-lg sm:text-xl font-semibold text-amber-700">
              🌾 NUTRINDO A FORÇA DO CAMPO! 🌾
            </p>
          </header>

          <hr className="my-6 border-green-700/30" />

          <section className="space-y-4 text-gray-700 leading-relaxed text-base sm:text-lg">
            <p>
              Fundada em <span className="font-bold text-green-700">2025</span>, na cidade de <span className="font-bold text-green-700">Caçador (SC)</span>, a Adubos Castelo Forte nasceu com um propósito claro: levar <span className="font-semibold">qualidade e produtividade</span> para o agricultor brasileiro. 💪🇧🇷
            </p>
            <p>
              Da pequena horta ao grande produtor, a Castelo Forte está ao seu lado com produtos de confiança, preços acessíveis e atendimento de quem entende o campo.
            </p>
          </section>

          <InfoCard icon="🌱" title="Nossos Produtos" color="bg-green-100 border-green-600 text-green-900">
            <p>
              Aqui você encontra pacotes de adubos a partir de <span className="text-2xl font-bold">R$ 29,90</span> — cada bolsa com <span className="font-bold">30 quilos</span> de pura potência para o seu solo!
            </p>
          </InfoCard>

          <InfoCard icon="🚚" title="Entrega Especial" color="bg-blue-100 border-blue-600 text-blue-900">
             <p>
              O melhor de tudo: <span className="font-bold">entrega grátis para todo o Brasil</span> a partir de 2 bolsas!
            </p>
          </InfoCard>
          
          <footer className="mt-8 pt-6 border-t border-green-700/30 text-center">
            <p className="text-lg sm:text-xl font-semibold text-green-800">
              📞 Adubos Castelo Forte – a base sólida para uma colheita de sucesso!
            </p>
          </footer>
        </div>
      </div>
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </main>
  );
};

export default App;
