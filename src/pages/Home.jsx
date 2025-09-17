import React from 'react';
import { Link } from 'react-router-dom';
import { mockEstatisticas } from '../data/mockData';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Encontre seu <span className="highlight">melhor amigo</span>
            </h1>
            <p className="hero-subtitle">
              Conectamos famílias com seus pets perdidos através de uma rede colaborativa de pessoas que se importam
            </p>
            <div className="hero-actions">
              <Link to="/busca" className="btn-primary">
                <i className="fas fa-search"></i>
                Buscar Pet
              </Link>
              <Link to="/cadastro" className="btn-secondary">
                <i className="fas fa-plus"></i>
                Cadastrar Pet
              </Link>
            </div>
          </div>
          <div className="hero-visual">
            <div className="pet-illustration">
              <div className="pet-card-1">
                <div className="pet-avatar">
                  <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=150&h=150&fit=crop&crop=face" alt="Cachorro" />
                </div>
                <div className="pet-info">
                  <h4>Rex</h4>
                  <p>Encontrado</p>
                </div>
              </div>
              <div className="pet-card-2">
                <div className="pet-avatar">
                  <img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=150&h=150&fit=crop&crop=face" alt="Gato" />
                </div>
                <div className="pet-info">
                  <h4>Luna</h4>
                  <p>Perdido</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Como Funciona</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-search"></i>
              </div>
              <h3>Busque</h3>
              <p>Use filtros avançados para encontrar pets perdidos na sua região</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-plus-circle"></i>
              </div>
              <h3>Cadastre</h3>
              <p>Registre seu pet perdido ou encontrado para ajudar na busca</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <i className="fas fa-bell"></i>
              </div>
              <h3>Receba Alertas</h3>
              <p>Seja notificado quando houver correspondências na sua área</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">{mockEstatisticas.petsEncontrados}+</div>
                <div className="stat-label">Pets Encontrados</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{mockEstatisticas.familiasFelizes}+</div>
                <div className="stat-label">Famílias Felizes</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">{mockEstatisticas.cidadesAtendidas}+</div>
                <div className="stat-label">Cidades Atendidas</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">24h</div>
                <div className="stat-label">Suporte Disponível</div>
              </div>
            </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Pronto para começar?</h2>
            <p>Junte-se à nossa comunidade e ajude a reunir famílias com seus pets</p>
            <Link to="/busca" className="btn-primary large">
              <i className="fas fa-rocket"></i>
              Começar Agora
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
