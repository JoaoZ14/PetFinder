import React, { useState } from 'react';
import { mockEspecies, mockCores, mockPortes, mockRacas } from '../data/mockData';
import './PetRegistration.css';

const PetRegistration = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Informações Básicas
    nome: '',
    especie: '',
    cor: '',
    raca: '',
    porte: '',
    idade: '',
    sexo: '',
    
    // Detalhes
    descricao: '',
    observacoes: '',
    vacinado: false,
    castrado: false,
    
    // Localização
    localizacao: '',
    endereco: '',
    lat: '',
    lng: '',
    
    // Contato
    nomeContato: '',
    telefone: '',
    email: '',
    
    // Foto
    foto: null,
    fotoPreview: null
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const steps = [
    { id: 1, title: 'Informações Básicas', icon: '🐾', description: 'Conte-nos sobre seu pet' },
    { id: 2, title: 'Detalhes', icon: '📝', description: 'Mais informações importantes' },
    { id: 3, title: 'Localização', icon: '📍', description: 'Onde seu pet foi perdido/encontrado' },
    { id: 4, title: 'Contato', icon: '📞', description: 'Como entrar em contato' },
    { id: 5, title: 'Foto', icon: '📸', description: 'Adicione uma foto do seu pet' },
    { id: 6, title: 'Revisão', icon: '✅', description: 'Confirme os dados' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'file') {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          setFormData(prev => ({
            ...prev,
            [name]: file,
            fotoPreview: e.target.result
          }));
        };
        reader.readAsDataURL(file);
      }
    } else if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Limpar erro do campo
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    switch (step) {
      case 1:
        if (!formData.nome.trim()) newErrors.nome = 'Nome é obrigatório';
        if (!formData.especie) newErrors.especie = 'Espécie é obrigatória';
        if (!formData.cor) newErrors.cor = 'Cor é obrigatória';
        if (!formData.porte) newErrors.porte = 'Porte é obrigatório';
        if (!formData.idade.trim()) newErrors.idade = 'Idade é obrigatória';
        if (!formData.sexo) newErrors.sexo = 'Sexo é obrigatório';
        break;
      case 2:
        if (!formData.descricao.trim()) newErrors.descricao = 'Descrição é obrigatória';
        break;
      case 3:
        if (!formData.localizacao.trim()) newErrors.localizacao = 'Localização é obrigatória';
        break;
      case 4:
        if (!formData.nomeContato.trim()) newErrors.nomeContato = 'Nome do contato é obrigatório';
        if (!formData.telefone.trim()) newErrors.telefone = 'Telefone é obrigatório';
        break;
      case 5:
        if (!formData.foto) newErrors.foto = 'Foto é obrigatória';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simular envio
    await new Promise(resolve => setTimeout(resolve, 2000));
    
      alert('Pet cadastrado com sucesso! 🎉');
    setIsSubmitting(false);
    
    // Reset form
      setFormData({
      nome: '', especie: '', cor: '', raca: '', porte: '', idade: '', sexo: '',
      descricao: '', observacoes: '', vacinado: false, castrado: false,
      localizacao: '', endereco: '', lat: '', lng: '',
      nomeContato: '', telefone: '', email: '',
      foto: null, fotoPreview: null
    });
    setCurrentStep(1);
      setErrors({});
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
  return (
          <div className="step-content">
            <h2>Conte-nos sobre seu pet</h2>
            <p className="step-description">Vamos começar com as informações básicas</p>
            
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="nome">Nome do Pet *</label>
          <input 
            id="nome" 
            name="nome"
            type="text" 
                  placeholder="Ex: Rex, Luna, Mia..."
            value={formData.nome}
            onChange={handleInputChange}
                  className={errors.nome ? 'error' : ''}
          />
                {errors.nome && <span className="error-message">{errors.nome}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="especie">Espécie *</label>
                <select
            id="especie" 
            name="especie"
            value={formData.especie}
            onChange={handleInputChange}
                  className={errors.especie ? 'error' : ''}
                >
                  <option value="">Selecione a espécie</option>
                  {mockEspecies.map(especie => (
                    <option key={especie} value={especie}>{especie}</option>
                  ))}
                </select>
                {errors.especie && <span className="error-message">{errors.especie}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="cor">Cor *</label>
                <select
            id="cor" 
            name="cor"
            value={formData.cor}
            onChange={handleInputChange}
                  className={errors.cor ? 'error' : ''}
                >
                  <option value="">Selecione a cor</option>
                  {mockCores.map(cor => (
                    <option key={cor} value={cor}>{cor}</option>
                  ))}
                </select>
                {errors.cor && <span className="error-message">{errors.cor}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="raca">Raça</label>
          <input 
            id="raca" 
            name="raca"
            type="text" 
            placeholder="Ex: Pastor Alemão, SRD..."
            value={formData.raca}
            onChange={handleInputChange}
          />
              </div>

              <div className="form-group">
                <label htmlFor="porte">Porte *</label>
                <select
            id="porte" 
            name="porte"
            value={formData.porte}
            onChange={handleInputChange}
                  className={errors.porte ? 'error' : ''}
                >
                  <option value="">Selecione o porte</option>
                  {mockPortes.map(porte => (
                    <option key={porte} value={porte}>{porte}</option>
                  ))}
                </select>
                {errors.porte && <span className="error-message">{errors.porte}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="idade">Idade *</label>
                <input
                  id="idade"
                  name="idade"
                  type="text"
                  placeholder="Ex: 2 anos, 6 meses..."
                  value={formData.idade}
                  onChange={handleInputChange}
                  className={errors.idade ? 'error' : ''}
                />
                {errors.idade && <span className="error-message">{errors.idade}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="sexo">Sexo *</label>
                <div className="radio-group">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="sexo"
                      value="Macho"
                      checked={formData.sexo === 'Macho'}
                      onChange={handleInputChange}
                    />
                    <span className="radio-custom"></span>
                    Macho
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="sexo"
                      value="Fêmea"
                      checked={formData.sexo === 'Fêmea'}
                      onChange={handleInputChange}
                    />
                    <span className="radio-custom"></span>
                    Fêmea
                  </label>
                </div>
                {errors.sexo && <span className="error-message">{errors.sexo}</span>}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="step-content">
            <h2>Mais detalhes importantes</h2>
            <p className="step-description">Informações que ajudarão na identificação</p>
            
            <div className="form-group">
              <label htmlFor="descricao">Descrição *</label>
              <textarea
                id="descricao"
                name="descricao"
                placeholder="Descreva características físicas, comportamento, onde foi perdido/encontrado..."
                value={formData.descricao}
                onChange={handleInputChange}
                className={errors.descricao ? 'error' : ''}
                rows="4"
              />
              {errors.descricao && <span className="error-message">{errors.descricao}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="observacoes">Observações Adicionais</label>
              <textarea
                id="observacoes"
                name="observacoes"
                placeholder="Informações extras como coleira, medicação, etc..."
                value={formData.observacoes}
                onChange={handleInputChange}
                rows="3"
              />
            </div>

            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="vacinado"
                  checked={formData.vacinado}
                  onChange={handleInputChange}
                />
                <span className="checkbox-custom"></span>
                Pet vacinado
              </label>
              
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="castrado"
                  checked={formData.castrado}
                  onChange={handleInputChange}
                />
                <span className="checkbox-custom"></span>
                Pet castrado
              </label>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="step-content">
            <h2>Onde seu pet foi perdido/encontrado?</h2>
            <p className="step-description">A localização é crucial para o sucesso da busca</p>
            
            <div className="form-group">
              <label htmlFor="localizacao">Localização *</label>
          <input 
            id="localizacao" 
            name="localizacao"
            type="text" 
                placeholder="Ex: Centro, Copacabana, Tijuca..."
            value={formData.localizacao}
                onChange={handleInputChange}
                className={errors.localizacao ? 'error' : ''}
              />
              {errors.localizacao && <span className="error-message">{errors.localizacao}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="endereco">Endereço Completo</label>
              <input
                id="endereco"
                name="endereco"
                type="text"
                placeholder="Rua, número, bairro, cidade..."
                value={formData.endereco}
                onChange={handleInputChange}
              />
            </div>

            <div className="location-help">
              <div className="help-icon">💡</div>
              <div className="help-text">
                <strong>Dica:</strong> Seja o mais específico possível. Informações como "próximo ao shopping" ou "na praça central" podem ser muito úteis.
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="step-content">
            <h2>Como entrar em contato?</h2>
            <p className="step-description">Informações para quem encontrar seu pet</p>
            
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="nomeContato">Seu Nome *</label>
                <input
                  id="nomeContato"
                  name="nomeContato"
                  type="text"
                  placeholder="Seu nome completo"
                  value={formData.nomeContato}
                  onChange={handleInputChange}
                  className={errors.nomeContato ? 'error' : ''}
                />
                {errors.nomeContato && <span className="error-message">{errors.nomeContato}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="telefone">Telefone *</label>
                <input
                  id="telefone"
                  name="telefone"
                  type="tel"
                  placeholder="(21) 99999-9999"
                  value={formData.telefone}
                  onChange={handleInputChange}
                  className={errors.telefone ? 'error' : ''}
                />
                {errors.telefone && <span className="error-message">{errors.telefone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">E-mail</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={formData.email}
            onChange={handleInputChange}
          />
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className="step-content">
            <h2>Adicione uma foto do seu pet</h2>
            <p className="step-description">Uma boa foto aumenta as chances de encontrar seu pet</p>
            
            <div className="photo-upload">
          <input 
            id="foto" 
            name="foto"
            type="file" 
            accept="image/*"
            onChange={handleInputChange}
                className="file-input"
              />
              <label htmlFor="foto" className="file-label">
                {formData.fotoPreview ? (
                  <div className="photo-preview">
                    <img src={formData.fotoPreview} alt="Preview" />
                    <div className="photo-overlay">
                      <i className="fas fa-camera"></i>
                      <span>Trocar foto</span>
                    </div>
                  </div>
                ) : (
                  <div className="photo-placeholder">
                    <i className="fas fa-camera"></i>
                    <span>Clique para adicionar foto</span>
                    <small>PNG, JPG até 5MB</small>
                  </div>
                )}
              </label>
              {errors.foto && <span className="error-message">{errors.foto}</span>}
            </div>

            <div className="photo-tips">
              <h4>Dicas para uma boa foto:</h4>
              <ul>
                <li>Use boa iluminação</li>
                <li>Mostre o pet de corpo inteiro</li>
                <li>Evite fotos muito distantes</li>
                <li>Seja claro e nítido</li>
              </ul>
            </div>
          </div>
        );

      case 6:
        return (
          <div className="step-content">
            <h2>Revise os dados</h2>
            <p className="step-description">Confira se tudo está correto antes de finalizar</p>
            
            <div className="review-summary">
              <div className="summary-section">
                <h3>Informações Básicas</h3>
                <div className="summary-item">
                  <strong>Nome:</strong> {formData.nome}
                </div>
                <div className="summary-item">
                  <strong>Espécie:</strong> {formData.especie}
                </div>
                <div className="summary-item">
                  <strong>Cor:</strong> {formData.cor}
                </div>
                <div className="summary-item">
                  <strong>Raça:</strong> {formData.raca || 'Não informado'}
                </div>
                <div className="summary-item">
                  <strong>Porte:</strong> {formData.porte}
                </div>
                <div className="summary-item">
                  <strong>Idade:</strong> {formData.idade}
                </div>
                <div className="summary-item">
                  <strong>Sexo:</strong> {formData.sexo}
                </div>
              </div>

              <div className="summary-section">
                <h3>Detalhes</h3>
                <div className="summary-item">
                  <strong>Descrição:</strong> {formData.descricao}
                </div>
                <div className="summary-item">
                  <strong>Vacinado:</strong> {formData.vacinado ? 'Sim' : 'Não'}
                </div>
                <div className="summary-item">
                  <strong>Castrado:</strong> {formData.castrado ? 'Sim' : 'Não'}
                </div>
              </div>

              <div className="summary-section">
                <h3>Localização</h3>
                <div className="summary-item">
                  <strong>Local:</strong> {formData.localizacao}
                </div>
                <div className="summary-item">
                  <strong>Endereço:</strong> {formData.endereco || 'Não informado'}
                </div>
              </div>

              <div className="summary-section">
                <h3>Contato</h3>
                <div className="summary-item">
                  <strong>Nome:</strong> {formData.nomeContato}
                </div>
                <div className="summary-item">
                  <strong>Telefone:</strong> {formData.telefone}
                </div>
                <div className="summary-item">
                  <strong>E-mail:</strong> {formData.email || 'Não informado'}
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="pet-registration-page">
      <div className="registration-container">
        {/* Header */}
        <div className="registration-header">
          <h1>Cadastro de Pet</h1>
          <p>Vamos ajudar você a encontrar seu pet perdido ou registrar um pet encontrado</p>
        </div>

        {/* Progress Steps */}
        <div className="progress-steps">
          {steps.map((step, index) => (
            <div key={step.id} className={`step ${currentStep >= step.id ? 'active' : ''} ${currentStep > step.id ? 'completed' : ''}`}>
              <div className="step-number">
                {currentStep > step.id ? <i className="fas fa-check"></i> : step.id}
              </div>
              <div className="step-info">
                <div className="step-title">{step.title}</div>
                <div className="step-description">{step.description}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Form Content */}
        <div className="form-container">
          <form onSubmit={handleSubmit}>
            {renderStepContent()}
            
            {/* Navigation Buttons */}
            <div className="form-navigation">
              {currentStep > 1 && (
                <button type="button" onClick={prevStep} className="btn-secondary">
                  <i className="fas fa-arrow-left"></i>
                  Voltar
                </button>
              )}
              
              {currentStep < steps.length ? (
                <button type="button" onClick={nextStep} className="btn-primary">
                  Continuar
                  <i className="fas fa-arrow-right"></i>
                </button>
              ) : (
                <button type="submit" className="btn-success" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Cadastrando...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-check"></i>
                      Finalizar Cadastro
                    </>
                  )}
                </button>
              )}
            </div>
        </form>
        </div>
      </div>
    </div>
  );
};

export default PetRegistration;
