import React, { useState, useEffect } from 'react';
import { mockAlerts, getAlertsNaoLidas } from '../data/mockData';
import './Alerts.css';

const Alerts = () => {
  const [alerts, setAlerts] = useState(mockAlerts);
  const [filteredAlerts, setFilteredAlerts] = useState(mockAlerts);
  const [filter, setFilter] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [unreadCount, setUnreadCount] = useState(getAlertsNaoLidas().length);
  const [selectedAlert, setSelectedAlert] = useState(null);

  useEffect(() => {
    // Simular notificações em tempo real
    const interval = setInterval(() => {
      // Aqui você implementaria a lógica para verificar novas notificações
    }, 30000); // Verifica a cada 30 segundos

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let filtered = alerts;

    // Filtrar por tipo
    if (filter !== 'todos') {
      filtered = filtered.filter(alert => alert.tipo === filter);
    }

    // Filtrar por busca
    if (searchTerm) {
      filtered = filtered.filter(alert => 
        alert.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        alert.mensagem.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredAlerts(filtered);
  }, [alerts, filter, searchTerm]);

  const markAsRead = (alertId) => {
    setAlerts(prev => 
      prev.map(alert => 
        alert.id === alertId ? { ...alert, lida: true } : alert
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setAlerts(prev => 
      prev.map(alert => ({ ...alert, lida: true }))
    );
    setUnreadCount(0);
  };

  const deleteAlert = (alertId) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
    setFilteredAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);
    
    if (diffInMinutes < 1) return 'Agora mesmo';
    if (diffInMinutes < 60) return `${diffInMinutes} min atrás`;
    if (diffInHours < 24) return `${diffInHours}h atrás`;
    if (diffInDays < 7) return `${diffInDays} dia${diffInDays > 1 ? 's' : ''} atrás`;
    
    const diffInWeeks = Math.floor(diffInDays / 7);
    return `${diffInWeeks} semana${diffInWeeks > 1 ? 's' : ''} atrás`;
  };

  const getAlertIcon = (tipo) => {
    switch (tipo) {
      case 'encontrado':
        return '🎉';
      case 'perdido':
        return '🚨';
      case 'urgente':
        return '⚡';
      case 'info':
        return 'ℹ️';
      default:
        return '📢';
    }
  };

  const getAlertPriority = (alert) => {
    const now = new Date();
    const alertDate = new Date(alert.data);
    const diffInHours = (now - alertDate) / (1000 * 60 * 60);
    
    if (diffInHours < 1) return 'urgente';
    if (diffInHours < 24) return 'alta';
    if (diffInHours < 72) return 'media';
    return 'baixa';
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgente':
        return '#dc3545';
      case 'alta':
        return '#fd7e14';
      case 'media':
        return '#ffc107';
      case 'baixa':
        return '#6c757d';
      default:
        return '#6c757d';
    }
  };

  const handleAlertClick = (alert) => {
    if (!alert.lida) {
      markAsRead(alert.id);
    }
    setSelectedAlert(alert);
  };

  const closeModal = () => {
    setSelectedAlert(null);
  };

  return (
    <div className="alerts-page">
      <div className="alerts-container">
        {/* Header */}
        <div className="alerts-header">
          <div className="header-content">
            <h1>Notificações</h1>
            <p>Mantenha-se atualizado sobre pets perdidos e encontrados</p>
          </div>
          <div className="header-actions">
            {unreadCount > 0 && (
              <button onClick={markAllAsRead} className="btn-mark-all">
                <i className="fas fa-check-double"></i>
                Marcar todas como lidas ({unreadCount})
              </button>
            )}
          </div>
        </div>

        {/* Filters and Search */}
        <div className="alerts-controls">
          <div className="search-box">
            <i className="fas fa-search"></i>
            <input
              type="text"
              placeholder="Buscar notificações..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="filter-tabs">
            <button 
              className={`filter-tab ${filter === 'todos' ? 'active' : ''}`}
              onClick={() => setFilter('todos')}
            >
              Todas ({alerts.length})
            </button>
            <button 
              className={`filter-tab ${filter === 'encontrado' ? 'active' : ''}`}
              onClick={() => setFilter('encontrado')}
            >
              Encontrados ({alerts.filter(a => a.tipo === 'encontrado').length})
            </button>
            <button 
              className={`filter-tab ${filter === 'perdido' ? 'active' : ''}`}
              onClick={() => setFilter('perdido')}
            >
              Perdidos ({alerts.filter(a => a.tipo === 'perdido').length})
            </button>
            <button 
              className={`filter-tab ${filter === 'nao-lidas' ? 'active' : ''}`}
              onClick={() => setFilter('nao-lidas')}
            >
              Não lidas ({unreadCount})
            </button>
          </div>
        </div>

        {/* Alerts List */}
        <div className="alerts-content">
          {filteredAlerts.length === 0 ? (
            <div className="no-alerts">
              <div className="no-alerts-icon">🔔</div>
              <h3>Nenhuma notificação encontrada</h3>
              <p>
                {searchTerm 
                  ? 'Tente ajustar os filtros de busca'
                  : 'Você está em dia! Nenhuma notificação pendente.'
                }
              </p>
            </div>
          ) : (
            <div className="alerts-grid">
              {filteredAlerts.map(alert => {
                const priority = getAlertPriority(alert);
                const priorityColor = getPriorityColor(priority);
                
                return (
                  <div
                    key={alert.id}
                    className={`alert-card ${alert.lida ? 'read' : 'unread'} priority-${priority}`}
                    onClick={() => handleAlertClick(alert)}
                  >
                    <div className="alert-card-header">
                      <div className="alert-icon">
                        {getAlertIcon(alert.tipo)}
                      </div>
                      <div className="alert-meta">
                        <span className="alert-time">{formatTimeAgo(alert.data)}</span>
                        <div className="alert-priority" style={{ backgroundColor: priorityColor }}>
                          {priority.toUpperCase()}
                        </div>
                      </div>
                      {!alert.lida && <div className="unread-indicator"></div>}
                    </div>
                    
                    <div className="alert-card-content">
                      <h3 className="alert-title">{alert.titulo}</h3>
                      <p className="alert-message">{alert.mensagem}</p>
                    </div>
                    
                    <div className="alert-card-footer">
                      <div className={`alert-type ${alert.tipo}`}>
                        {alert.tipo === 'encontrado' ? 'Pet Encontrado' : 'Pet Perdido'}
                      </div>
                      <div className="alert-actions">
                        <button 
                          className="btn-action"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteAlert(alert.id);
                          }}
                          title="Excluir notificação"
                        >
                          <i className="fas fa-trash"></i>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Modal de Detalhes */}
      {selectedAlert && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedAlert.titulo}</h2>
              <button className="modal-close" onClick={closeModal}>
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="modal-body">
              <div className="alert-details">
                <div className="detail-item">
                  <strong>Tipo:</strong>
                  <span className={`alert-type ${selectedAlert.tipo}`}>
                    {selectedAlert.tipo === 'encontrado' ? 'Pet Encontrado' : 'Pet Perdido'}
                  </span>
                </div>
                <div className="detail-item">
                  <strong>Data:</strong>
                  <span>{new Date(selectedAlert.data).toLocaleString('pt-BR')}</span>
                </div>
                <div className="detail-item">
                  <strong>Mensagem:</strong>
                  <p>{selectedAlert.mensagem}</p>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-secondary" onClick={closeModal}>
                Fechar
              </button>
              <button 
                className="btn-primary"
                onClick={() => {
                  // Aqui você implementaria a ação específica do alerta
                  alert('Ação executada!');
                  closeModal();
                }}
              >
                Ver Detalhes do Pet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Alerts;
