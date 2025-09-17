import React, { useState, useEffect } from 'react';
import { mockUsers, mockPets } from '../data/mockData';
import './Profile.css';

const Profile = () => {
  const [user, setUser] = useState(mockUsers[0]);
  const [activeTab, setActiveTab] = useState('perfil');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    nome: user.nome,
    email: user.email,
    telefone: user.telefone,
    endereco: user.endereco,
    cidade: user.cidade,
    estado: user.estado,
    cep: user.cep,
    bio: user.bio || ''
  });
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [userPets, setUserPets] = useState([]);
  const [stats, setStats] = useState({
    petsCadastrados: 0,
    petsEncontrados: 0,
    diasMembro: 0,
    contribuicoes: 0
  });

  useEffect(() => {
    // Calcular estatísticas do usuário
    const userPetsData = mockPets.filter(pet => user.petsCadastrados.includes(pet.id));
    setUserPets(userPetsData);
    
    const diasMembro = Math.floor((new Date() - new Date(user.dataCadastro)) / (1000 * 60 * 60 * 24));
    
    setStats({
      petsCadastrados: user.petsCadastrados.length,
      petsEncontrados: user.petsEncontrados.length,
      diasMembro: diasMembro,
      contribuicoes: user.petsCadastrados.length + user.petsEncontrados.length
    });
  }, [user]);

  const handleEdit = () => {
    setIsEditing(true);
    setEditData({
      nome: user.nome,
      email: user.email,
      telefone: user.telefone,
      endereco: user.endereco,
      cidade: user.cidade,
      estado: user.estado,
      cep: user.cep,
      bio: user.bio || ''
    });
  };

  const handleSave = () => {
    setUser(prev => ({
      ...prev,
      ...editData,
      avatar: avatarPreview || prev.avatar
    }));
    setIsEditing(false);
    setAvatarPreview(null);
    alert('Perfil atualizado com sucesso! 🎉');
  };

  const handleCancel = () => {
    setIsEditing(false);
    setAvatarPreview(null);
    setEditData({
      nome: user.nome,
      email: user.email,
      telefone: user.telefone,
      endereco: user.endereco,
      cidade: user.cidade,
      estado: user.estado,
      cep: user.cep,
      bio: user.bio || ''
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setAvatarPreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
    if (window.confirm('Tem certeza que deseja sair?')) {
      alert('Logout realizado com sucesso!');
      // Aqui você implementaria a lógica de logout real
    }
  };

  const tabs = [
    { id: 'perfil', label: 'Perfil', icon: 'fas fa-user' },
    { id: 'pets', label: 'Meus Pets', icon: 'fas fa-heart' },
    { id: 'atividades', label: 'Atividades', icon: 'fas fa-chart-bar' },
    { id: 'configuracoes', label: 'Configurações', icon: 'fas fa-cog' }
  ];

  const renderProfileTab = () => (
    <div className="profile-tab">
      <div className="profile-header">
        <div className="avatar-section">
          <div className="avatar-container">
            {avatarPreview || user.avatar ? (
              <img 
                src={avatarPreview || user.avatar} 
                alt="Avatar" 
                className="avatar-image"
              />
            ) : (
              <div className="avatar-placeholder">
                <i className="fas fa-user"></i>
              </div>
            )}
            {isEditing && (
              <label className="avatar-upload">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                />
                <i className="fas fa-camera"></i>
              </label>
            )}
          </div>
          <div className="user-basic-info">
            <h2>{user.nome}</h2>
            <p className="user-email">{user.email}</p>
            <p className="member-since">
              Membro há {stats.diasMembro} dias
            </p>
          </div>
        </div>
        
        {!isEditing && (
          <div className="profile-actions">
            <button onClick={handleEdit} className="btn-edit">
              <i className="fas fa-edit"></i>
              Editar Perfil
            </button>
            <button onClick={handleLogout} className="btn-logout">
              <i className="fas fa-sign-out-alt"></i>
              Sair
            </button>
          </div>
        )}
      </div>

      <div className="profile-content">
        {isEditing ? (
          <div className="edit-form">
            <div className="form-section">
              <h3>Informações Pessoais</h3>
              <div className="form-grid">
            <div className="form-group">
                  <label htmlFor="nome">Nome Completo *</label>
              <input
                id="nome"
                name="nome"
                type="text"
                value={editData.nome}
                onChange={handleInputChange}
                    placeholder="Seu nome completo"
              />
            </div>
            <div className="form-group">
                  <label htmlFor="email">E-mail *</label>
              <input
                id="email"
                name="email"
                type="email"
                value={editData.email}
                onChange={handleInputChange}
                    placeholder="seu@email.com"
              />
            </div>
            <div className="form-group">
                  <label htmlFor="telefone">Telefone *</label>
              <input
                id="telefone"
                name="telefone"
                type="tel"
                value={editData.telefone}
                onChange={handleInputChange}
                    placeholder="(21) 99999-9999"
                  />
                </div>
                <div className="form-group full-width">
                  <label htmlFor="bio">Biografia</label>
                  <textarea
                    id="bio"
                    name="bio"
                    value={editData.bio}
                    onChange={handleInputChange}
                    placeholder="Conte um pouco sobre você..."
                    rows="3"
              />
            </div>
              </div>
            </div>

            <div className="form-section">
              <h3>Endereço</h3>
              <div className="form-grid">
                <div className="form-group full-width">
                  <label htmlFor="endereco">Endereço *</label>
              <input
                id="endereco"
                name="endereco"
                type="text"
                value={editData.endereco}
                onChange={handleInputChange}
                    placeholder="Rua, número, bairro"
              />
            </div>
              <div className="form-group">
                  <label htmlFor="cidade">Cidade *</label>
                <input
                  id="cidade"
                  name="cidade"
                  type="text"
                  value={editData.cidade}
                  onChange={handleInputChange}
                    placeholder="Sua cidade"
                />
              </div>
              <div className="form-group">
                  <label htmlFor="estado">Estado *</label>
                <input
                  id="estado"
                  name="estado"
                  type="text"
                  value={editData.estado}
                  onChange={handleInputChange}
                    placeholder="UF"
                    maxLength="2"
                />
            </div>
            <div className="form-group">
                  <label htmlFor="cep">CEP *</label>
              <input
                id="cep"
                name="cep"
                type="text"
                value={editData.cep}
                onChange={handleInputChange}
                    placeholder="00000-000"
              />
            </div>
              </div>
            </div>

            <div className="form-actions">
              <button onClick={handleCancel} className="btn-cancel">
                <i className="fas fa-times"></i>
                Cancelar
              </button>
              <button onClick={handleSave} className="btn-save">
                <i className="fas fa-check"></i>
                Salvar Alterações
              </button>
            </div>
          </div>
        ) : (
          <div className="profile-info">
            <div className="info-section">
              <h3>Informações Pessoais</h3>
              <div className="info-grid">
                <div className="info-item">
                  <i className="fas fa-user"></i>
                  <div>
                    <label>Nome</label>
                    <span>{user.nome}</span>
                  </div>
                </div>
                <div className="info-item">
                  <i className="fas fa-envelope"></i>
                  <div>
                    <label>E-mail</label>
                    <span>{user.email}</span>
                  </div>
                </div>
                <div className="info-item">
                  <i className="fas fa-phone"></i>
                  <div>
                    <label>Telefone</label>
                    <span>{user.telefone}</span>
                  </div>
                </div>
                {user.bio && (
                  <div className="info-item full-width">
                    <i className="fas fa-quote-left"></i>
                    <div>
                      <label>Biografia</label>
                      <span>{user.bio}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="info-section">
              <h3>Endereço</h3>
              <div className="info-grid">
                <div className="info-item full-width">
                  <i className="fas fa-map-marker-alt"></i>
                  <div>
                    <label>Endereço</label>
                    <span>{user.endereco}</span>
                  </div>
                </div>
                <div className="info-item">
                  <i className="fas fa-city"></i>
                  <div>
                    <label>Cidade</label>
                    <span>{user.cidade}</span>
                  </div>
                </div>
                <div className="info-item">
                  <i className="fas fa-flag"></i>
                  <div>
                    <label>Estado</label>
                    <span>{user.estado}</span>
                  </div>
                </div>
                <div className="info-item">
                  <i className="fas fa-mail-bulk"></i>
                  <div>
                    <label>CEP</label>
                    <span>{user.cep}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderPetsTab = () => (
    <div className="pets-tab">
      <div className="pets-header">
        <h2>Meus Pets</h2>
        <button className="btn-add-pet">
          <i className="fas fa-plus"></i>
          Cadastrar Pet
        </button>
      </div>
      
      {userPets.length === 0 ? (
        <div className="no-pets">
          <div className="no-pets-icon">🐾</div>
          <h3>Nenhum pet cadastrado</h3>
          <p>Comece cadastrando seu primeiro pet para usar o PetFinder!</p>
          <button className="btn-primary">
            <i className="fas fa-plus"></i>
            Cadastrar Primeiro Pet
          </button>
        </div>
      ) : (
        <div className="pets-grid">
          {userPets.map(pet => (
            <div key={pet.id} className="pet-card">
              <div className="pet-image">
                {pet.foto ? (
                  <img src={pet.foto} alt={pet.nome} />
                ) : (
                  <div className="pet-placeholder">
                    {pet.especie === 'Cachorro' ? '🐕' : '🐱'}
                  </div>
                )}
                <div className="pet-status">
                  <span className={`status-badge ${pet.status}`}>
                    {pet.status === 'encontrado' ? 'Encontrado' : 'Perdido'}
                  </span>
                </div>
              </div>
              <div className="pet-info">
                <h3>{pet.nome}</h3>
                <p className="pet-details">
                  {pet.especie} • {pet.porte} • {pet.cor}
                </p>
                <p className="pet-location">
                  <i className="fas fa-map-marker-alt"></i>
                  {pet.localizacao}
                </p>
              </div>
              <div className="pet-actions">
                <button className="btn-action">
                  <i className="fas fa-edit"></i>
                </button>
                <button className="btn-action">
                  <i className="fas fa-eye"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const renderActivitiesTab = () => (
    <div className="activities-tab">
      <h2>Minhas Atividades</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-paw"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.petsCadastrados}</h3>
            <p>Pets Cadastrados</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-search"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.petsEncontrados}</h3>
            <p>Pets Encontrados</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-calendar"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.diasMembro}</h3>
            <p>Dias como Membro</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">
            <i className="fas fa-heart"></i>
          </div>
          <div className="stat-content">
            <h3>{stats.contribuicoes}</h3>
            <p>Contribuições</p>
          </div>
        </div>
      </div>

      <div className="recent-activities">
        <h3>Atividades Recentes</h3>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon">
              <i className="fas fa-plus"></i>
            </div>
            <div className="activity-content">
              <p>Você cadastrou um novo pet: <strong>Rex</strong></p>
              <span className="activity-time">Há 2 horas</span>
            </div>
          </div>
          
          <div className="activity-item">
            <div className="activity-icon">
              <i className="fas fa-check"></i>
            </div>
            <div className="activity-content">
              <p>Pet <strong>Luna</strong> foi encontrado!</p>
              <span className="activity-time">Ontem</span>
            </div>
          </div>
          
          <div className="activity-item">
            <div className="activity-icon">
              <i className="fas fa-user-plus"></i>
            </div>
            <div className="activity-content">
              <p>Você se juntou ao PetFinder</p>
              <span className="activity-time">{stats.diasMembro} dias atrás</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderSettingsTab = () => (
    <div className="settings-tab">
      <h2>Configurações</h2>
      
      <div className="settings-sections">
        <div className="settings-section">
          <h3>Notificações</h3>
          <div className="setting-item">
            <div className="setting-info">
              <label>Notificações por e-mail</label>
              <p>Receba atualizações sobre seus pets</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
          
          <div className="setting-item">
            <div className="setting-info">
              <label>Notificações push</label>
              <p>Receba notificações no navegador</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h3>Privacidade</h3>
          <div className="setting-item">
            <div className="setting-info">
              <label>Perfil público</label>
              <p>Permitir que outros usuários vejam seu perfil</p>
            </div>
            <label className="toggle-switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h3>Conta</h3>
          <div className="setting-actions">
            <button className="btn-secondary">
              <i className="fas fa-key"></i>
              Alterar Senha
            </button>
            <button className="btn-danger">
              <i className="fas fa-trash"></i>
              Excluir Conta
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="profile-page">
      <div className="profile-container">
        {/* Header */}
        <div className="profile-page-header">
          <h1>Meu Perfil</h1>
          <p>Gerencie suas informações e atividades</p>
        </div>

        {/* Tabs */}
        <div className="profile-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <i className={tab.icon}></i>
              <span className="tab-label">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'perfil' && renderProfileTab()}
          {activeTab === 'pets' && renderPetsTab()}
          {activeTab === 'atividades' && renderActivitiesTab()}
          {activeTab === 'configuracoes' && renderSettingsTab()}
        </div>
      </div>
    </div>
  );
};

export default Profile;
