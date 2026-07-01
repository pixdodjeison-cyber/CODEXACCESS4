import React, { useState, useEffect } from 'react';
import { 
  PhoneCall, 
  Mail, 
  MapPin, 
  Send, 
  Smartphone, 
  HelpCircle, 
  Sparkles,
  Award,
  CheckCircle,
  Clock
} from 'lucide-react';
import { LeadFormData } from '../types';

interface ContactFormProps {
  contrastMode: string;
  preselectedService: string;
}

export function ContactForm({ contrastMode, preselectedService }: ContactFormProps) {
  const [formData, setFormData] = useState<LeadFormData>({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    urgency: 'media'
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sync selection defaults from services clicks
  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({
        ...prev,
        service: preselectedService
      }));
    }
  }, [preselectedService]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const executeSendMailSimulated = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Por favor, preencha todos os campos obrigatórios (*).');
      return;
    }

    setLoading(true);

    // Simulate database / server-side email dispatch
    setTimeout(() => {
      setLoading(false);
      setFormSubmitted(true);
    }, 1500);
  };

  const getWhatsAppSubmitUrl = () => {
    const baseUrl = 'https://wa.me/5511999999999';
    const textStr = `Olá! Meu nome é *${formData.name}*${formData.company ? ` da empresa *${formData.company}*` : ''}. 
Gostaria de solicitar um orçamento para o serviço: *${formData.service || 'Vários'}*.
*E-mail de contato:* ${formData.email}
*Telefone:* ${formData.phone}
*Nível de Urgência:* ${formData.urgency.toUpperCase()}
*Informações Adicionais:*
${formData.message || 'Sem mensagem especificada.'}`;

    return `${baseUrl}?text=${encodeURIComponent(textStr)}`;
  };

  const triggerReset = () => {
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      service: '',
      message: '',
      urgency: 'media'
    });
    setFormSubmitted(false);
  };

  return (
    <section 
      id="contato" 
      className={`py-20 md:py-28 transition-all duration-300 border-b ${
        contrastMode === 'high-contrast' 
          ? 'bg-black text-yellow-400 border-yellow-400' 
          : contrastMode === 'dark-contrast'
            ? 'bg-slate-950 border-slate-800 text-slate-100'
            : 'bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border-slate-900'
      }`}
      aria-labelledby="contact-form-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className={`text-xs uppercase font-mono tracking-widest font-bold px-3 py-1 rounded border ${
            contrastMode === 'high-contrast' 
              ? 'border-yellow-400 text-yellow-400' 
              : 'border-[#00df5d]/20 text-[#00df5d] bg-[#00df5d]/10'
          }`}>
            Contato e Orçamentos
          </span>
          <h2 id="contact-form-heading" className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-white mt-4">
            Vamos Crescer Sua Empresa Juntos?
          </h2>
          <p className={`mt-4 text-base ${contrastMode === 'high-contrast' ? 'text-white' : 'text-slate-400'}`}>
            Solicite uma análise técnica de sua presença digital e um orçamento sob medida para o seu orçamento comercial. Retornamos em menos de 2 horas em dias úteis.
          </p>
        </div>

        {/* Form & Map Splits layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: Interactive Lead-capture Form */}
          <div className="lg:col-span-7">
            <div className={`p-6 sm:p-10 rounded-3xl border h-full flex flex-col justify-between ${
              contrastMode === 'high-contrast'
                ? 'bg-black border-yellow-400'
                : 'bg-slate-900/40 border-slate-800/80'
            }`}>
              
              {!formSubmitted ? (
                <form onSubmit={executeSendMailSimulated} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name block */}
                    <div className="space-y-1">
                      <label htmlFor="form-name" className="text-xs font-bold text-slate-350">
                        Seu Nome Completo *
                      </label>
                      <input 
                        type="text" 
                        id="form-name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Ex: Clara Rezende"
                        className={`w-full py-2.5 px-4 rounded-lg text-sm bg-slate-950 border ${
                          contrastMode === 'high-contrast' 
                            ? 'border-yellow-400 focus:outline outline-white text-yellow-405' 
                            : 'border-slate-800 focus:border-[#00df5d] text-slate-100'
                        }`}
                        aria-required="true"
                      />
                    </div>

                    {/* Company block */}
                    <div className="space-y-1">
                      <label htmlFor="form-company" className="text-xs font-bold text-slate-350">
                        Nome da Empresa
                      </label>
                      <input 
                        type="text" 
                        id="form-company"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Ex: Advocacia Rezende"
                        className={`w-full py-2.5 px-4 rounded-lg text-sm bg-slate-950 border ${
                          contrastMode === 'high-contrast' 
                            ? 'border-yellow-400 focus:outline outline-white text-yellow-405' 
                            : 'border-slate-800 focus:border-[#00df5d] text-slate-100'
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* E-mail block */}
                    <div className="space-y-1">
                      <label htmlFor="form-email" className="text-xs font-bold text-slate-350">
                        E-mail Corporativo *
                      </label>
                      <input 
                        type="email" 
                        id="form-email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Ex: clara@suaempresa.com.br"
                        className={`w-full py-2.5 px-4 rounded-lg text-sm bg-slate-950 border ${
                          contrastMode === 'high-contrast' 
                            ? 'border-yellow-400 focus:outline outline-white text-yellow-405' 
                            : 'border-slate-800 focus:border-[#00df5d] text-slate-100'
                        }`}
                        aria-required="true"
                      />
                    </div>

                    {/* Phone block */}
                    <div className="space-y-1">
                      <label htmlFor="form-phone" className="text-xs font-bold text-slate-350">
                        Telefone / WhatsApp *
                      </label>
                      <input 
                        type="tel" 
                        id="form-phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Ex: (11) 99999-9999"
                        className={`w-full py-2.5 px-4 rounded-lg text-sm bg-slate-950 border ${
                          contrastMode === 'high-contrast' 
                            ? 'border-yellow-400 focus:outline outline-white text-yellow-405' 
                            : 'border-slate-800 focus:border-[#00df5d] text-slate-100'
                        }`}
                        aria-required="true"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Service block */}
                    <div className="space-y-1">
                      <label htmlFor="form-service" className="text-xs font-bold text-slate-350">
                        Serviço Desejado *
                      </label>
                      <select
                        id="form-service"
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleInputChange}
                        className={`w-full py-2.5 px-4 rounded-lg text-sm bg-slate-950 border ${
                          contrastMode === 'high-contrast' 
                            ? 'border-yellow-400 focus:outline outline-white text-yellow-405' 
                            : 'border-slate-800 focus:border-[#00df5d] text-slate-100'
                        }`}
                        aria-required="true"
                      >
                        <option value="">Selecione o serviço...</option>
                        <option value="Desenvolvimento de Sites">Desenvolvimento de Sites</option>
                        <option value="Desenvolvimento de Aplicativos">Desenvolvimento de Aplicativos</option>
                        <option value="Gestão de Redes Sociais">Gestão de Redes Sociais</option>
                        <option value="Google Ads">Google Ads</option>
                        <option value="Meta Ads">Meta Ads</option>
                        <option value="SEO (Otimização)">SEO (Otimização para o Google)</option>
                        <option value="Acessibilidade Web & WCAG">Acessibilidade Web & Adequação</option>
                        <option value="Consultoria Digital Geral">Consultoria Digital Geral</option>
                      </select>
                    </div>

                    {/* Urgency selection */}
                    <div className="space-y-1">
                      <label htmlFor="form-urgency" className="text-xs font-bold text-slate-350">
                        Urgência de Entrega *
                      </label>
                      <select
                        id="form-urgency"
                        name="urgency"
                        required
                        value={formData.urgency}
                        onChange={handleInputChange}
                        className={`w-full py-2.5 px-4 rounded-lg text-sm bg-slate-950 border ${
                          contrastMode === 'high-contrast' 
                            ? 'border-yellow-400 focus:outline outline-white text-yellow-405' 
                            : 'border-slate-800 focus:border-[#00df5d] text-slate-100'
                        }`}
                        aria-required="true"
                      >
                        <option value="baixa">Baixa (Orçamento / Pesquisa Inicial)</option>
                        <option value="media">Média (Aproximadamente em 30 dias)</option>
                        <option value="alta">Alta (Urgência / Início Imediato)</option>
                      </select>
                    </div>
                  </div>

                  {/* Message body block */}
                  <div className="space-y-1">
                    <label htmlFor="form-message" className="text-xs font-bold text-slate-350">
                      Descreva seu projeto ou suas principais dúvidas
                    </label>
                    <textarea 
                      id="form-message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Ex: Gostaria de criar um site institucional moderno contendo conformidade total com a Lei de Inclusão Brasileira."
                      className={`w-full py-2.5 px-4 rounded-lg text-sm bg-slate-950 border ${
                        contrastMode === 'high-contrast' 
                          ? 'border-yellow-400 focus:outline outline-white text-yellow-405' 
                          : 'border-slate-800 focus:border-[#00df5d] text-slate-100'
                      }`}
                    />
                  </div>

                  {/* Dual submission models: Simulated via e-mail pipeline OR formatted WhatsApp link */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className={`flex-1 inline-flex items-center justify-center space-x-2 py-3.5 px-6 rounded-lg font-bold text-sm transition outline-none ${
                        contrastMode === 'high-contrast'
                          ? 'bg-yellow-400 text-black font-extrabold hover:bg-yellow-300'
                          : 'bg-[#00df5d] text-slate-950 hover:bg-[#00c550] shadow-md shadow-[#00df5d]/10'
                      }`}
                    >
                      <Send className="h-4 w-4" />
                      <span>{loading ? 'Enviando Proposta...' : 'Enviar por E-mail'}</span>
                    </button>

                    <a
                      href={getWhatsAppSubmitUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center space-x-2 py-3.5 px-6 rounded-lg font-bold text-sm border transition outline-none ${
                        contrastMode === 'high-contrast'
                          ? 'border-2 border-yellow-400 text-yellow-400 hover:bg-white/10'
                          : 'border-slate-700 bg-slate-950 text-slate-100 hover:bg-slate-900 hover:border-[#00df5d]/50'
                      }`}
                    >
                      <PhoneCall className="h-4 w-4 text-[#00df5d]" />
                      <span>Enviar via WhatsApp</span>
                    </a>
                  </div>

                </form>
              ) : (
                /* Success template indicator states */
                <div className="text-center py-16 px-4 flex flex-col items-center justify-center space-y-6 animate-fade-in">
                  <div className={`h-16 w-16 rounded-full flex items-center justify-center border-2 ${
                    contrastMode === 'high-contrast' ? 'border-yellow-400 text-yellow-400' : 'border-[#00df5d] text-[#00df5d] bg-[#00df5d]/15'
                  }`}>
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <h3 className="text-2xl font-bold font-display text-white">Solicitação Enviada com Sucesso!</h3>
                  <div className={`text-sm max-w-md ${contrastMode === 'high-contrast' ? 'text-white' : 'text-slate-300'}`}>
                    Nossa equipe de especialistas em tecnologia e marketing digital recebeu seus dados da empresa <strong>{formData.company || 'Padrão'}</strong> para o projeto de <strong>{formData.service}</strong>.
                    <br /><br />
                    Iremos preparar um dossiê técnico de pré-analise e ligamos para você nas próximas 2 horas.
                  </div>
                  
                  <div className="flex gap-4 pt-4">
                    <button
                      onClick={triggerReset}
                      className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded transition"
                    >
                      Voltar ao Formulário
                    </button>
                    <a
                      href={getWhatsAppSubmitUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-2.5 bg-[#00df5d] hover:bg-[#00c550] text-slate-950 font-bold text-xs rounded transition flex items-center space-x-1"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      <span>Chamar no WhatsApp</span>
                    </a>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Column 2: Legal Contacts info representation */}
          <div className="lg:col-span-5 flex flex-col h-full">
            
            {/* Direct listings info */}
            <div className={`p-6 sm:p-8 rounded-3xl border flex-1 flex flex-col justify-center ${
              contrastMode === 'high-contrast'
                ? 'bg-black border-yellow-400 text-yellow-400'
                : 'bg-slate-900/40 border-slate-800'
            }`}>
              <h3 className="text-lg font-bold font-display text-white mb-6">Informações de Contato</h3>
              
              <div className="space-y-6" aria-label="Canais de Contato oficiais CodeAccess">

                {/* Email address */}
                <div className="flex items-start space-x-3 text-xs sm:text-sm">
                  <Mail className="h-5 w-5 text-[#00df5d] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">E-mail:</strong>
                    <span className="text-slate-400">contato@codeaccess.com.br</span>
                  </div>
                </div>

                {/* Phone connections */}
                <div className="flex items-start space-x-3 text-xs sm:text-sm">
                  <PhoneCall className="h-5 w-5 text-[#00df5d] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Telefone Comercial:</strong>
                    <span className="text-slate-400">+55 (11) 99999-9999</span>
                  </div>
                </div>

                {/* Support time */}
                <div className="flex items-start space-x-3 text-xs sm:text-sm">
                  <Clock className="h-5 w-5 text-[#00df5d] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block">Horário de Atendimento:</strong>
                    <span className="text-slate-400">Segunda a Sexta, das 09h às 18h (Horário de Brasília)</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
