import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const LoginPage = styled.div`
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 0;
`;

const LoginContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  max-width: 1000px;
  width: 100%;
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  min-height: 600px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    margin: 1rem;
    border-radius: 16px;
  }
`;

const LoginCard = styled.div`
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;

  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
  }

  @media (max-width: 480px) {
    padding: 1.5rem 1rem;
  }
`;

const LoginHeader = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const LogoContainer = styled.div`
  margin-bottom: 1.5rem;
`;

const Logo = styled.img`
  height: 150px;
  width: auto;
  margin-bottom: -50px;
  max-width: 100%;
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #2d3748;
  margin-bottom: 0.5rem;

  @media (max-width: 768px) {
    font-size: 1.8rem;
  }

  @media (max-width: 480px) {
    font-size: 1.6rem;
  }
`;

const Subtitle = styled.p`
  color: #64748b;
  font-size: 1rem;
`;

const LoginForm = styled.form`
  margin-bottom: 2rem;
`;

const FormGroup = styled.div`
  margin-bottom: 1.5rem;
`;

const Label = styled.label`
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 0.5rem;
`;

const InputContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const InputIcon = styled.i`
  position: absolute;
  left: 1rem;
  color: #64748b;
  font-size: 0.9rem;
  z-index: 2;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.875rem 1rem 0.875rem 2.5rem;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #f8f9fa;

  &:focus {
    outline: none;
    border-color: #9ac499;
    background: white;
    box-shadow: 0 0 0 3px rgba(154, 196, 153, 0.1);
  }

  &.error {
    border-color: #dc3545;
    background: #fff5f5;
  }
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: 1rem;
  background: none;
  border: none;
  color: #64748b;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 6px;
  transition: all 0.3s ease;

  &:hover {
    color: #9ac499;
    background: rgba(154, 196, 153, 0.1);
  }
`;

const ErrorMessage = styled.span`
  color: #dc3545;
  font-size: 0.8rem;
  margin-top: 0.25rem;
  display: block;
`;

const FormOptions = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
`;

const RememberMe = styled.label`
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: 0.9rem;
  color: #2d3748;

  input[type="checkbox"] {
    display: none;
  }
`;

const CheckboxCustom = styled.span`
  width: 18px;
  height: 18px;
  border: 2px solid #e9ecef;
  border-radius: 4px;
  margin-right: 0.5rem;
  position: relative;
  transition: all 0.3s ease;

  ${RememberMe} input[type="checkbox"]:checked + & {
    border-color: #9ac499;
    background: #9ac499;

    &::after {
      content: '✓';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      color: white;
      font-size: 0.7rem;
      font-weight: bold;
    }
  }
`;

const ForgotPassword = styled(Link)`
  color: #9ac499;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;

  &:hover {
    color: #5c705b;
    text-decoration: underline;
  }
`;

const LoginButton = styled.button`
  width: 100%;
  padding: 0.875rem 2rem;
  background: linear-gradient(135deg, #9ac499, #5c705b);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 2rem;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(154, 196, 153, 0.3);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

const Divider = styled.div`
  text-align: center;
  margin: 2rem 0;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    background: #e9ecef;
  }

  span {
    background: white;
    padding: 0 1rem;
    color: #64748b;
    font-size: 0.9rem;
    position: relative;
    z-index: 1;
  }
`;

const SocialLogin = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;

  @media (max-width: 768px) {
    gap: 0.75rem;
  }
`;

const SocialButton = styled.button`
  width: 100%;
  padding: 0.875rem 2rem;
  border: 2px solid #e9ecef;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: white;

  &.google {
    color: #db4437;

    &:hover {
      border-color: #db4437;
      background: #fff5f5;
      transform: translateY(-2px);
    }
  }

  &.facebook {
    color: #4267B2;

    &:hover {
      border-color: #4267B2;
      background: #f0f4ff;
      transform: translateY(-2px);
    }
  }
`;

const RegisterLink = styled.div`
  text-align: center;

  p {
    color: #64748b;
    font-size: 0.9rem;
  }

  .link {
    color: #9ac499;
    text-decoration: none;
    font-weight: 600;
    margin-left: 0.5rem;
    transition: all 0.3s ease;

    &:hover {
      color: #5c705b;
      text-decoration: underline;
    }
  }
`;

const LoginSide = styled.div`
  background: linear-gradient(135deg, #9ac499, #5c705b);
  padding: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('/img/3-Photoroom.png') center/cover;
    opacity: 0.3;
    z-index: 1;
  }

  @media (max-width: 768px) {
    display: none;
  }
`;

const SideContent = styled.div`
  position: relative;
  z-index: 2;
  text-align: center;
`;

const SideTitle = styled.h2`
  font-size: 2.2rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  line-height: 1.3;
  color: white;
`;

const SideText = styled.p`
  font-size: 1.1rem;
  line-height: 1.6;
  margin-bottom: 2.5rem;
  opacity: 0.9;
  color: white;
`;

const Features = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Feature = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 1rem;
  font-weight: 500;
  color: white;

  i {
    font-size: 1.5rem;
    width: 30px;
    text-align: center;
    color: white;
  }
`;

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    senha: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Limpar erro do campo
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = 'E-mail é obrigatório';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'E-mail inválido';
    }

    if (!formData.senha.trim()) {
      newErrors.senha = 'Senha é obrigatória';
    } else if (formData.senha.length < 6) {
      newErrors.senha = 'Senha deve ter pelo menos 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    
    // Simular login
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simular sucesso do login
    alert('Login realizado com sucesso! 🎉');
    setIsLoading(false);
    navigate('/');
  };

  const handleGoogleLogin = () => {
    alert('Login com Google em desenvolvimento...');
  };

  const handleFacebookLogin = () => {
    alert('Login com Facebook em desenvolvimento...');
  };

  return (
    <LoginPage>
      <LoginContainer>
        <LoginCard>
          {/* Header */}
          <LoginHeader>
            <LogoContainer>
              <Logo src="/img/Pet Finder (1)-Photoroom.png" alt="PetFinder" />
            </LogoContainer>
            <Title>Bem-vindo de volta!</Title>
            <Subtitle>Faça login para continuar ajudando pets</Subtitle>
          </LoginHeader>

          {/* Form */}
          <LoginForm onSubmit={handleSubmit}>
            <FormGroup>
              <Label htmlFor="email">E-mail</Label>
              <InputContainer>
                <InputIcon className="fas fa-envelope" />
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={errors.email ? 'error' : ''}
                />
              </InputContainer>
              {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
            </FormGroup>

            <FormGroup>
              <Label htmlFor="senha">Senha</Label>
              <InputContainer>
                <InputIcon className="fas fa-lock" />
                <Input
                  id="senha"
                  name="senha"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Sua senha"
                  value={formData.senha}
                  onChange={handleInputChange}
                  className={errors.senha ? 'error' : ''}
                />
                <PasswordToggle
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </PasswordToggle>
              </InputContainer>
              {errors.senha && <ErrorMessage>{errors.senha}</ErrorMessage>}
            </FormGroup>

            <FormOptions>
              <RememberMe>
                <input type="checkbox" />
                <CheckboxCustom />
                Lembrar de mim
              </RememberMe>
              <ForgotPassword to="/esqueci-senha">
                Esqueci minha senha
              </ForgotPassword>
            </FormOptions>

            <LoginButton 
              type="submit" 
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Entrando...
                </>
              ) : (
                <>
                  <i className="fas fa-sign-in-alt"></i>
                  Entrar
                </>
              )}
            </LoginButton>
          </LoginForm>

          {/* Divider */}
          <Divider>
            <span>ou</span>
          </Divider>

          {/* Social Login */}
          <SocialLogin>
            <SocialButton 
              type="button" 
              className="google"
              onClick={handleGoogleLogin}
            >
              <i className="fab fa-google"></i>
              Continuar com Google
            </SocialButton>
            <SocialButton 
              type="button" 
              className="facebook"
              onClick={handleFacebookLogin}
            >
              <i className="fab fa-facebook-f"></i>
              Continuar com Facebook
            </SocialButton>
          </SocialLogin>

          {/* Register Link */}
          <RegisterLink>
            <p>
              Não tem uma conta? 
              <Link to="/registro" className="link">
                Cadastre-se aqui
              </Link>
            </p>
          </RegisterLink>
        </LoginCard>

        {/* Side Image */}
        <LoginSide>
          <SideContent>
            <SideTitle>Juntos por uma causa nobre</SideTitle>
            <SideText>
              Faça parte da nossa comunidade que trabalha incansavelmente 
              para reunir pets perdidos com suas famílias.
            </SideText>
            <Features>
              <Feature>
                <i className="fas fa-heart"></i>
                <span>Conectamos famílias</span>
              </Feature>
              <Feature>
                <i className="fas fa-shield-alt"></i>
                <span>100% seguro</span>
              </Feature>
              <Feature>
                <i className="fas fa-users"></i>
                <span>Comunidade ativa</span>
              </Feature>
            </Features>
          </SideContent>
        </LoginSide>
      </LoginContainer>
    </LoginPage>
  );
};

export default Login;