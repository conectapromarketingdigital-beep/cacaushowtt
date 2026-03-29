import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../../home/components/Header';
import Footer from '../../home/components/Footer';
import PurchaseNotification from '../../../components/PurchaseNotification';

interface Product {
  id: number;
  name: string;
  image: string;
  price?: number;
  originalPrice?: number;
  discount?: string;
}

const PAYMENT_LINKS: { price: number; url: string }[] = [
  { price: 29.00, url: 'https://invictuspaycheckout.com.br/c/cacau-shoia-copia-copia-copia-copia-copia-copia-copia-copia-RDHYGm' },
  { price: 29.90, url: 'https://invictuspaycheckout.com.br/c/cacau-shoia-copia-copia-copia-copia-copia-copia-copia-copia-RDHYGm' },
  { price: 39.90, url: 'https://invictuspaycheckout.com.br/c/cacau-shoia-copia-copia-copia-copia-copia-copia-copia-copia-copia-copia-c7IRoz' },
  { price: 57.80, url: 'https://invictuspaycheckout.com.br/c/cacau-shoia-copia-copia-copia-copia-copia-copia-copia-copia-copia-yZ2ZG9' },
  { price: 67.80, url: 'https://invictuspaycheckout.com.br/c/cacau-shoia-copia-copia-copia-copia-copia-copia-copia-copia-copia-copia-copia-Tlrmfw' },
];

function getPaymentLink(total: number): string | null {
  const rounded = Math.round(total * 100) / 100;
  const match = PAYMENT_LINKS.find((p) => Math.abs(p.price - rounded) < 0.01);
  return match ? match.url : null;
}

const testimonials = [
  {
    id: 1,
    name: 'Gabriela S.',
    location: 'São Paulo',
    text: 'Os ovos chegaram bem embalados e com prazo ótimo. O sabor é incrível e o presente fez muito sucesso na família!',
    rating: 5,
    image: 'https://static.readdy.ai/image/ddd27c74337d78412f71885615407497/4b3075f0b524ec15dd1eb5e45ad76cfe.jpeg',
  },
  {
    id: 2,
    name: 'Felipe M.',
    location: 'Bahia',
    text: 'Comprei para presentear e ficou perfeito! Entregou dentro do prazo e a qualidade do chocolate é surpreendente.',
    rating: 5,
    image: 'https://static.readdy.ai/image/ddd27c74337d78412f71885615407497/ed6bb490eb8f3cef57d21d8b72c989fd.jpeg',
  },
  {
    id: 3,
    name: 'Ana Paula L.',
    location: 'Belo Horizonte',
    text: 'Meu filho amou! O desconto de 65% e o frete grátis fizeram toda a diferença. Com certeza vou comprar de novo.',
    rating: 5,
    image: 'https://static.readdy.ai/image/ddd27c74337d78412f71885615407497/200388e5b20d2f0b2fc74095cdcb11cc.jpeg',
  },
  {
    id: 4,
    name: 'Carlos R.',
    location: 'Curitiba',
    text: 'Excelente custo-benefício. Produto de qualidade com desconto real. Páscoa mais doce e mais barata!',
    rating: 5,
    image: 'https://static.readdy.ai/image/ddd27c74337d78412f71885615407497/50b1c3edeaf9eaee147e8c0abcaafc33.jpeg',
  },
];

export default function PagamentoPage() {
  const location = useLocation();

  const product: Product = location.state?.product || {
    id: 1,
    name: 'Ovo de Páscoa Cacau Show Premium',
    image: 'https://static.readdy.ai/image/ddd27c74337d78412f71885615407497/68f8043d00ea9da06c98a2877f8dd39f.webp',
    price: 29.90,
    originalPrice: 142.57,
    discount: '65% OFF',
  };

  const dadosPessoais = location.state?.dadosPessoais;
  const endereco = location.state?.endereco;
  const orderBump = location.state?.orderBump || false;
  const bumpPrice = location.state?.bumpPrice || 0;

  const bumpProduct = {
    name: 'Ovo de Páscoa Dreams Dubai Pistache 400g',
    image: 'https://static.readdy.ai/image/ddd27c74337d78412f71885615407497/68f8043d00ea9da06c98a2877f8dd39f.webp',
  };

  const productPrice = product.price ?? 29.90;
  const total = location.state?.cartTotal ?? (orderBump ? productPrice + bumpPrice : productPrice);

  const formatPrice = (value: number) =>
    value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    // TikTok Pixel - InitiateCheckout event
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const ttq = (window as any).ttq;
      if (ttq) {
        ttq.track('InitiateCheckout', {
          value: total,
          currency: 'BRL',
          contents: [
            {
              content_id: String(product.id),
              content_name: product.name,
              quantity: 1,
              price: productPrice,
            },
          ],
        });
      }
    } catch (_) {
      // silently ignore pixel errors
    }
  }, []);

  const handlePixPayment = () => {
    // TikTok Pixel - Purchase event
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const ttq = (window as any).ttq;
      if (ttq) {
        ttq.track('Purchase', {
          value: total,
          currency: 'BRL',
          contents: [
            {
              content_id: String(product.id),
              content_name: product.name,
              quantity: 1,
              price: productPrice,
            },
          ],
        });
      }
    } catch (_) {
      // silently ignore pixel errors
    }

    const paymentUrl = getPaymentLink(total);
    if (paymentUrl) {
      window.location.href = paymentUrl;
    } else {
      alert(`Link de pagamento não encontrado para R$ ${formatPrice(total)}. Entre em contato com o suporte.`);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 pt-20 sm:pt-24 pb-12 sm:pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Cabeçalho */}
          <div className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
              Finalizar Pedido
            </h1>
            <p className="text-sm sm:text-base text-gray-600">
              Você está quase lá! Confirme e realize o pagamento via Pix.
            </p>
          </div>

          {/* Seção de Pagamento */}
          <div id="pix-section" className="mb-6 sm:mb-8 bg-white rounded-lg border border-gray-200 p-4 sm:p-6 lg:p-8">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">
              Forma de Pagamento
            </h2>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4 sm:p-6 mb-4 sm:mb-6">
              <div className="flex items-center gap-3 sm:gap-4 mb-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#28a745] rounded-lg flex items-center justify-center flex-shrink-0">
                  <i className="ri-secure-payment-line text-white text-2xl sm:text-3xl"></i>
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-900">Pagamento via Pix</h3>
                  <p className="text-xs sm:text-sm text-gray-600">Aprovação instantânea • 100% seguro</p>
                </div>
              </div>
              <ul className="space-y-2 mb-2">
                {[
                  'Pagamento rápido e seguro',
                  'Confirmação imediata do pedido',
                  'Disponível 24h por dia, 7 dias por semana',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs sm:text-sm text-gray-700">
                    <i className="ri-check-line text-[#28a745] text-base sm:text-lg flex-shrink-0"></i>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Total */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-5 flex justify-between items-center">
              <div>
                <p className="text-xs text-gray-500 mb-0.5">Total do pedido</p>
                <p className="text-2xl sm:text-3xl font-bold text-[#8B4513]">
                  R$ {formatPrice(total)}
                </p>
                <p className="text-xs text-green-700 font-medium mt-0.5">
                  <i className="ri-truck-line mr-1"></i>Frete Grátis incluso
                </p>
              </div>
              <div className="text-right">
                {product.discount && (
                  <span className="inline-block bg-[#8B4513] text-white text-xs font-bold px-3 py-1 rounded-full">
                    {product.discount}
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={handlePixPayment}
              className="w-full bg-[#28a745] hover:bg-[#218838] active:scale-95 active:bg-[#1e7e34] text-white font-extrabold py-4 px-6 rounded-xl transition-all duration-200 text-base sm:text-lg whitespace-nowrap cursor-pointer flex items-center justify-center gap-2"
              style={{ minHeight: '52px', boxShadow: '0 4px 14px rgba(40,167,69,0.4)' }}
            >
              <i className="ri-secure-payment-line text-xl"></i>
              Pagar R$ {formatPrice(total)} via Pix
            </button>
          </div>

          {/* Grid: Depoimentos + Resumo */}
          <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Depoimentos */}
            <div className="lg:col-span-2 order-2 lg:order-1">
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 lg:p-8">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6 text-center">
                  O que nossos clientes dizem
                </h2>
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  {testimonials.map((t) => (
                    <div key={t.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <div className="flex items-center gap-0.5 mb-3">
                        {[...Array(t.rating)].map((_, i) => (
                          <i key={i} className="ri-star-fill text-yellow-400 text-sm"></i>
                        ))}
                      </div>
                      <p className="text-gray-700 mb-4 leading-relaxed text-xs sm:text-sm">
                        &quot;{t.text}&quot;
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 flex-shrink-0">
                          <img src={t.image} alt={t.name} className="w-full h-full object-cover rounded-full" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 text-xs sm:text-sm">{t.name}</p>
                          <p className="text-xs text-gray-500">{t.location}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Resumo do Pedido */}
            <div className="lg:col-span-1 order-1 lg:order-2">
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 lg:sticky lg:top-24">
                <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-4">
                  Resumo do Pedido
                </h2>

                <div className="flex items-center gap-3 mb-3">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-50 border border-gray-100">
                    <img src={product.image} alt={product.name} className="w-full h-full object-contain p-1" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-gray-900 leading-snug line-clamp-2">
                      {product.name}
                    </p>
                    {product.discount && (
                      <span className="inline-block mt-1 text-xs font-bold text-[#8B4513] bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                        {product.discount}
                      </span>
                    )}
                  </div>
                </div>

                {orderBump && (
                  <div className="flex items-center gap-3 mb-3 pt-3 border-t border-dashed border-yellow-300">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-50">
                      <img src={bumpProduct.image} alt={bumpProduct.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-gray-900 leading-snug line-clamp-2">
                        {bumpProduct.name}
                      </p>
                      <span className="inline-block mt-1 text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                        52% OFF
                      </span>
                    </div>
                  </div>
                )}

                <div className="space-y-2 mb-3 border-t pt-3">
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-gray-600">Produto</span>
                    <span className="font-semibold text-[#8B4513]">R$ {formatPrice(productPrice)}</span>
                  </div>
                  {orderBump && (
                    <div className="flex justify-between items-center text-xs sm:text-sm">
                      <span className="text-gray-600">Dubai Pistache</span>
                      <span className="font-semibold text-red-500">R$ {formatPrice(bumpPrice)}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center text-xs sm:text-sm">
                    <span className="text-gray-600">Frete</span>
                    <span className="font-semibold text-green-600">Grátis</span>
                  </div>
                </div>

                <div className="border-t pt-3 mb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm sm:text-base font-bold text-gray-900">Total</span>
                    <span className="text-lg sm:text-2xl font-bold text-[#28a745]">
                      R$ {formatPrice(total)}
                    </span>
                  </div>
                </div>

                {dadosPessoais && (
                  <div className="border-t pt-3 mb-3">
                    <h3 className="font-semibold text-gray-900 mb-2 text-xs sm:text-sm">Dados do cliente</h3>
                    <div className="space-y-1 text-xs text-gray-600">
                      <p><span className="font-medium">Nome:</span> {dadosPessoais.nomeCompleto}</p>
                      <p><span className="font-medium">E-mail:</span> {dadosPessoais.email}</p>
                      <p><span className="font-medium">CPF:</span> {dadosPessoais.cpf}</p>
                      <p><span className="font-medium">Celular:</span> {dadosPessoais.celular}</p>
                    </div>
                  </div>
                )}

                {endereco && (
                  <div className="border-t pt-3">
                    <h3 className="font-semibold text-gray-900 mb-2 text-xs sm:text-sm">Endereço de entrega</h3>
                    <div className="text-xs text-gray-600 leading-relaxed">
                      <p>{endereco.endereco}, {endereco.numero}</p>
                      {endereco.complemento && <p>{endereco.complemento}</p>}
                      <p>{endereco.bairro}</p>
                      <p>{endereco.cidade} - {endereco.estado}</p>
                      <p>CEP: {endereco.cep}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Segurança + entrega */}
          <div className="mt-6 sm:mt-8 bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center flex-shrink-0">
                <img
                  src="https://static.readdy.ai/image/ddd27c74337d78412f71885615407497/04774be4e85c4231e9f1201155aa39fb.jpeg"
                  alt="Correios"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-sm sm:text-base">Entrega via PAC - Correios</h3>
                <p className="text-xs sm:text-sm text-gray-500">Prazo estimado: 8 a 12 dias úteis</p>
              </div>
              <span className="ml-auto bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                Frete Grátis
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm text-gray-600 pt-4 border-t border-gray-200">
              {[
                { icon: 'ri-shield-check-line', label: 'Dados protegidos' },
                { icon: 'ri-lock-line', label: 'Compra segura' },
                { icon: 'ri-truck-line', label: 'Entrega garantida' },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-1.5">
                  <i className={`${icon} text-[#28a745] text-base sm:text-lg`}></i>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <PurchaseNotification />
      <Footer />
    </div>
  );
}
