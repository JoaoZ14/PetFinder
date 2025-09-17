import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Register.css';

const Register = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Informações Pessoais
    nome: '',
    sobrenome: '',
    email: '',
    telefone: '',
    dataNascimento: '',
    
    // Endereço
    cep: '',
    endereco: '',
    numero: '',
    complemento: '',
    bairro: '',
    cidade: '',
    estado: '',
    
    // Conta
    senha: '',
    confirmarSenha: '',
    
    // Termos
    aceitarTermos: false,
    receberNotificacoes: true
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const steps = [
    { id: 1, title: 'Informações Pessoais', icon: '👤', description: 'Conte-nos sobre você' },
    { id: 2, title: 'Endereço', icon: '📍', description: 'Onde você mora' },
    { id: 3, title: 'Conta', icon: '🔐', description: 'Crie sua senha' },
    { id: 4, title: 'Termos', icon: '✅', description: 'Aceite os termos' }
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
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
        if (!formData.sobrenome.trim()) newErrors.sobrenome = 'Sobrenome é obrigatório';
        if (!formData.email.trim()) {
          newErrors.email = 'E-mail é obrigatório';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
          newErrors.email = 'E-mail inválido';
        }
        if (!formData.telefone.trim()) newErrors.telefone = 'Telefone é obrigatório';
        if (!formData.dataNascimento) newErrors.dataNascimento = 'Data de nascimento é obrigatória';
        break;
      case 2:
        if (!formData.cep.trim()) newErrors.cep = 'CEP é obrigatório';
        if (!formData.endereco.trim()) newErrors.endereco = 'Endereço é obrigatório';
        if (!formData.numero.trim()) newErrors.numero = 'Número é obrigatório';
        if (!formData.bairro.trim()) newErrors.bairro = 'Bairro é obrigatório';
        if (!formData.cidade.trim()) newErrors.cidade = 'Cidade é obrigatória';
        if (!formData.estado) newErrors.estado = 'Estado é obrigatório';
        break;
      case 3:
        if (!formData.senha.trim()) {
          newErrors.senha = 'Senha é obrigatória';
        } else if (formData.senha.length < 6) {
          newErrors.senha = 'Senha deve ter pelo menos 6 caracteres';
        }
        if (!formData.confirmarSenha.trim()) {
          newErrors.confirmarSenha = 'Confirmação de senha é obrigatória';
        } else if (formData.senha !== formData.confirmarSenha) {
          newErrors.confirmarSenha = 'Senhas não coincidem';
        }
        break;
      case 4:
        if (!formData.aceitarTermos) newErrors.aceitarTermos = 'Você deve aceitar os termos de uso';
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
    
    // Simular cadastro
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('Conta criada com sucesso! 🎉');
    setIsSubmitting(false);
    navigate('/login');
  };

  const handleGoogleRegister = () => {
    alert('Cadastro com Google em desenvolvimento...');
  };

  const handleFacebookRegister = () => {
    alert('Cadastro com Facebook em desenvolvimento...');
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="step-content">
            <h2>Conte-nos sobre você</h2>
            <p className="step-description">Vamos começar com suas informações básicas</p>
            
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="nome">Nome *</label>
                <input
                  id="nome"
                  name="nome"
                  type="text"
                  placeholder="Seu nome"
                  value={formData.nome}
                  onChange={handleInputChange}
                  className={errors.nome ? 'error' : ''}
                />
                {errors.nome && <span className="error-message">{errors.nome}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="sobrenome">Sobrenome *</label>
                <input
                  id="sobrenome"
                  name="sobrenome"
                  type="text"
                  placeholder="Seu sobrenome"
                  value={formData.sobrenome}
                  onChange={handleInputChange}
                  className={errors.sobrenome ? 'error' : ''}
                />
                {errors.sobrenome && <span className="error-message">{errors.sobrenome}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">E-mail *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={errors.email ? 'error' : ''}
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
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
                <label htmlFor="dataNascimento">Data de Nascimento *</label>
                <input
                  id="dataNascimento"
                  name="dataNascimento"
                  type="date"
                  value={formData.dataNascimento}
                  onChange={handleInputChange}
                  className={errors.dataNascimento ? 'error' : ''}
                />
                {errors.dataNascimento && <span className="error-message">{errors.dataNascimento}</span>}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="step-content">
            <h2>Onde você mora?</h2>
            <p className="step-description">Precisamos do seu endereço para localização</p>
            
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="cep">CEP *</label>
                <input
                  id="cep"
                  name="cep"
                  type="text"
                  placeholder="00000-000"
                  value={formData.cep}
                  onChange={handleInputChange}
                  className={errors.cep ? 'error' : ''}
                />
                {errors.cep && <span className="error-message">{errors.cep}</span>}
              </div>

              <div className="form-group form-group-wide">
                <label htmlFor="endereco">Endereço *</label>
                <input
                  id="endereco"
                  name="endereco"
                  type="text"
                  placeholder="Rua, Avenida, etc."
                  value={formData.endereco}
                  onChange={handleInputChange}
                  className={errors.endereco ? 'error' : ''}
                />
                {errors.endereco && <span className="error-message">{errors.endereco}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="numero">Número *</label>
                <input
                  id="numero"
                  name="numero"
                  type="text"
                  placeholder="123"
                  value={formData.numero}
                  onChange={handleInputChange}
                  className={errors.numero ? 'error' : ''}
                />
                {errors.numero && <span className="error-message">{errors.numero}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="complemento">Complemento</label>
                <input
                  id="complemento"
                  name="complemento"
                  type="text"
                  placeholder="Apto, casa, etc."
                  value={formData.complemento}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="bairro">Bairro *</label>
                <input
                  id="bairro"
                  name="bairro"
                  type="text"
                  placeholder="Seu bairro"
                  value={formData.bairro}
                  onChange={handleInputChange}
                  className={errors.bairro ? 'error' : ''}
                />
                {errors.bairro && <span className="error-message">{errors.bairro}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="cidade">Cidade *</label>
                <input
                  id="cidade"
                  name="cidade"
                  type="text"
                  placeholder="Sua cidade"
                  value={formData.cidade}
                  onChange={handleInputChange}
                  className={errors.cidade ? 'error' : ''}
                />
                {errors.cidade && <span className="error-message">{errors.cidade}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="estado">Estado *</label>
                <select
                  id="estado"
                  name="estado"
                  value={formData.estado}
                  onChange={handleInputChange}
                  className={errors.estado ? 'error' : ''}
                >
                  <option value="">Selecione o estado</option>
                  <option value="AC">Acre</option>
                  <option value="AL">Alagoas</option>
                  <option value="AP">Amapá</option>
                  <option value="AM">Amazonas</option>
                  <option value="BA">Bahia</option>
                  <option value="CE">Ceará</option>
                  <option value="DF">Distrito Federal</option>
                  <option value="ES">Espírito Santo</option>
                  <option value="GO">Goiás</option>
                  <option value="MA">Maranhão</option>
                  <option value="MT">Mato Grosso</option>
                  <option value="MS">Mato Grosso do Sul</option>
                  <option value="MG">Minas Gerais</option>
                  <option value="PA">Pará</option>
                  <option value="PB">Paraíba</option>
                  <option value="PR">Paraná</option>
                  <option value="PE">Pernambuco</option>
                  <option value="PI">Piauí</option>
                  <option value="RJ">Rio de Janeiro</option>
                  <option value="RN">Rio Grande do Norte</option>
                  <option value="RS">Rio Grande do Sul</option>
                  <option value="RO">Rondônia</option>
                  <option value="RR">Roraima</option>
                  <option value="SC">Santa Catarina</option>
                  <option value="SP">São Paulo</option>
                  <option value="SE">Sergipe</option>
                  <option value="TO">Tocantins</option>
                </select>
                {errors.estado && <span className="error-message">{errors.estado}</span>}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="step-content">
            <h2>Crie sua senha</h2>
            <p className="step-description">Escolha uma senha segura para sua conta</p>
            
            <div className="form-group">
              <label htmlFor="senha">Senha *</label>
              <div className="input-container">
                <input
                  id="senha"
                  name="senha"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Mínimo 6 caracteres"
                  value={formData.senha}
                  onChange={handleInputChange}
                  className={errors.senha ? 'error' : ''}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
              {errors.senha && <span className="error-message">{errors.senha}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="confirmarSenha">Confirmar Senha *</label>
              <div className="input-container">
                <input
                  id="confirmarSenha"
                  name="confirmarSenha"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Digite a senha novamente"
                  value={formData.confirmarSenha}
                  onChange={handleInputChange}
                  className={errors.confirmarSenha ? 'error' : ''}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  <i className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
              {errors.confirmarSenha && <span className="error-message">{errors.confirmarSenha}</span>}
            </div>

            <div className="password-tips">
              <h4>Dicas para uma senha segura:</h4>
              <ul>
                <li>Use pelo menos 6 caracteres</li>
                <li>Combine letras, números e símbolos</li>
                <li>Evite informações pessoais</li>
                <li>Não use a mesma senha em outros sites</li>
              </ul>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="step-content">
            <h2>Termos e condições</h2>
            <p className="step-description">Leia e aceite nossos termos de uso</p>
            
            <div className="terms-container">
              <div className="terms-content">
                <h3>Termos de Uso do PetFinder</h3>
                <p>
                  Ao usar nossa plataforma, você concorda em:
                </p>
                <ul>
                  <li>Fornecer informações verdadeiras e atualizadas</li>
                  <li>Respeitar outros usuários e animais</li>
                  <li>Não usar a plataforma para atividades ilegais</li>
                  <li>Manter a confidencialidade de sua conta</li>
                  <li>Reportar comportamentos inadequados</li>
                </ul>
                <p>
                  Nós nos comprometemos a proteger seus dados pessoais e 
                  usar as informações apenas para melhorar nossos serviços.
                </p>
              </div>

              <div className="checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="aceitarTermos"
                    checked={formData.aceitarTermos}
                    onChange={handleInputChange}
                  />
                  <span className="checkbox-custom"></span>
                  Eu li e aceito os <Link to="/termos" className="terms-link">termos de uso</Link> e <Link to="/privacidade" className="terms-link">política de privacidade</Link> *
                </label>
                {errors.aceitarTermos && <span className="error-message">{errors.aceitarTermos}</span>}
                
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="receberNotificacoes"
                    checked={formData.receberNotificacoes}
                    onChange={handleInputChange}
                  />
                  <span className="checkbox-custom"></span>
                  Quero receber notificações sobre pets perdidos na minha região
                </label>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="register-page">
      <div className="register-container">
        {/* Header */}
        <div className="register-header">
          <div className="logo-container">
            <img src="/img/3-Photoroom.png" alt="PetFinder" className="logo" />
          </div>
          <h1>Cadastre-se no PetFinder</h1>
          <p>Junte-se à nossa comunidade e ajude pets a encontrarem suas famílias</p>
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

        {/* Form Container */}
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
                      Criando conta...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-user-plus"></i>
                      Criar Conta
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Divider */}
        <div className="divider">
          <span>ou</span>
        </div>

        {/* Social Register */}
        <div className="social-register">
          <button 
            type="button" 
            className="social-btn google-btn"
            onClick={handleGoogleRegister}
          >
            <i className="fab fa-google"></i>
            Cadastrar com Google
          </button>
          <button 
            type="button" 
            className="social-btn facebook-btn"
            onClick={handleFacebookRegister}
          >
            <i className="fab fa-facebook-f"></i>
            Cadastrar com Facebook
          </button>
        </div>

        {/* Login Link */}
        <div className="login-link">
          <p>
            Já tem uma conta? 
            <Link to="/login" className="link">
              Faça login aqui
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;