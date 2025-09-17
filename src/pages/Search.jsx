import React, { useState, useEffect, useRef } from 'react';
import { mockPets, getPetsByFiltros, mockEspecies, mockCores, mockPortes } from '../data/mockData';
import './Search.css';

const Search = () => {
  const [searchData, setSearchData] = useState({
    localizacao: '',
    especie: '',
    cor: '',
    porte: '',
    status: 'todos'
  });
  const [results, setResults] = useState([]);
  const [showMap, setShowMap] = useState(false); // Inicia com lista (false)
  const [selectedPet, setSelectedPet] = useState(null);
  const [mapLoading, setMapLoading] = useState(false);
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const mapInitAttempts = useRef(0);
  const resizeObserverRef = useRef(null);

  // Usar dados mockados importados
  const especies = mockEspecies;
  const cores = mockCores;
  const portes = mockPortes;


  // Carregar todos os pets automaticamente ao montar o componente
  useEffect(() => {
    setResults(mockPets);
    // Não mostrar o mapa automaticamente - deixar o usuário escolher
  }, []);

  // Cleanup do mapa quando o componente for desmontado
  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSearchData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const filteredResults = getPetsByFiltros(searchData);
    setResults(filteredResults);
    // Manter a visualização atual (lista ou mapa)
  };

  const clearFilters = () => {
    setSearchData({
      localizacao: '',
      especie: '',
      cor: '',
      porte: '',
      status: 'todos'
    });
    setResults([]);
    setShowMap(false);
  };

  const loadAllPets = () => {
    setResults(mockPets);
    // Manter a visualização atual (lista ou mapa)
  };

  const refreshMap = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }
    setMapLoading(true);
    mapInitAttempts.current = 0;
    
    // Forçar re-render do container
    if (mapRef.current) {
      mapRef.current.style.display = 'none';
      mapRef.current.offsetHeight; // Force reflow
      mapRef.current.style.display = 'block';
    }
    
    setTimeout(() => {
      initializeMap();
    }, 100);
  };

  // Função de debug para verificar o estado do container
  const debugMapContainer = () => {
    if (!mapRef.current) {
      console.log('❌ MapRef não está disponível');
      return;
    }
    
    const container = mapRef.current;
    const rect = container.getBoundingClientRect();
    const computedStyle = getComputedStyle(container);
    
    console.log('🔍 Debug do Container do Mapa:', {
      'Elemento existe': !!container,
      'No DOM': !!container.parentNode,
      'Dimensões': { width: rect.width, height: rect.height },
      'Display': computedStyle.display,
      'Visibility': computedStyle.visibility,
      'Opacity': computedStyle.opacity,
      'Position': computedStyle.position,
      'Z-index': computedStyle.zIndex,
      'ShowMap state': showMap,
      'MapLoading state': mapLoading
    });
  };

  // Inicializar mapa
  useEffect(() => {
    if (showMap) {
      setMapLoading(true);
      mapInitAttempts.current = 0; // Reset attempts counter
      
      // Limpar mapa existente se houver
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }

      // Limpar observer anterior se existir
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
        resizeObserverRef.current = null;
      }

      const initMap = () => {
        console.log('🔄 Iniciando processo de inicialização do mapa...');
        console.log('📊 Estado atual:', { showMap, mapLoading, hasMapRef: !!mapRef.current });
        
        // Verificar se o ref está disponível
        if (!mapRef.current) {
          console.warn('❌ MapRef ainda não está disponível, aguardando...');
          requestAnimationFrame(initMap);
          return;
        }
        
        console.log('✅ MapRef disponível, verificando Leaflet...');

        // Carregar Leaflet dinamicamente se não estiver carregado
        if (!window.L) {
          const script = document.createElement('script');
          script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
          script.onload = () => {
            // Aguardar um pouco mais após o carregamento do script
            setTimeout(() => initializeMap(), 100);
          };
          script.onerror = () => {
            console.error('Erro ao carregar Leaflet');
            setMapLoading(false);
          };
          document.head.appendChild(script);

          const link = document.createElement('link');
          link.rel = 'stylesheet';
          link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
          document.head.appendChild(link);
        } else {
          // Abordagem simplificada - tentar inicializar diretamente
          console.log('🚀 Leaflet já carregado, tentando inicializar mapa diretamente...');
          
          // Verificar se o container já tem dimensões
          const rect = mapRef.current.getBoundingClientRect();
          console.log('📐 Dimensões atuais do container:', { width: rect.width, height: rect.height });
          
          if (rect.width > 0 && rect.height > 0) {
            console.log('✅ Container já tem dimensões, inicializando mapa...');
            initializeMap();
          } else {
            console.log('⏳ Container ainda não tem dimensões, aguardando...');
            // Usar ResizeObserver como fallback
            if (window.ResizeObserver && mapRef.current) {
              console.log('👀 Configurando ResizeObserver como fallback...');
              resizeObserverRef.current = new ResizeObserver((entries) => {
                console.log('📏 ResizeObserver detectou mudança:', entries.length, 'entries');
                for (let entry of entries) {
                  const { width, height } = entry.contentRect;
                  console.log('📐 Dimensões detectadas:', { width, height });
                  if (width > 0 && height > 0) {
                    console.log('✅ Container do mapa detectado com dimensões adequadas:', { width, height });
                    resizeObserverRef.current.disconnect();
                    resizeObserverRef.current = null;
                    initializeMap();
                    break;
                  }
                }
              });
              resizeObserverRef.current.observe(mapRef.current);
              console.log('👀 ResizeObserver configurado e observando container');
              
              // Fallback: tentar inicializar após um tempo limite
              setTimeout(() => {
                if (resizeObserverRef.current) {
                  console.warn('⚠️ ResizeObserver timeout, tentando inicializar mapa...');
                  resizeObserverRef.current.disconnect();
                  resizeObserverRef.current = null;
                  initializeMap();
                }
              }, 2000);
            } else {
              // Fallback final
              console.log('🔄 Usando fallback final...');
              const fallbackInit = () => {
                if (mapRef.current) {
                  const rect = mapRef.current.getBoundingClientRect();
                  if (rect.width > 0 && rect.height > 0) {
                    console.log('✅ Container detectado via fallback:', { width: rect.width, height: rect.height });
                    initializeMap();
                  } else {
                    mapInitAttempts.current += 1;
                    if (mapInitAttempts.current < 10) {
                      console.log(`🔄 Fallback tentativa ${mapInitAttempts.current}/10`);
                      setTimeout(fallbackInit, 300);
                    } else {
                      console.error('❌ Fallback timeout - container não detectado');
                      setMapLoading(false);
                    }
                  }
                }
              };
              setTimeout(fallbackInit, 200);
            }
          }
        }
      };

      // Usar requestAnimationFrame para garantir que o DOM esteja pronto
      requestAnimationFrame(initMap);
    }

    // Cleanup
    return () => {
      if (resizeObserverRef.current) {
        resizeObserverRef.current.disconnect();
        resizeObserverRef.current = null;
      }
    };
  }, [showMap]);

  const initializeMap = () => {
    if (!mapRef.current || !window.L) {
      console.error('❌ MapRef ou Leaflet não disponível');
      setMapLoading(false);
      return;
    }

    try {
      const L = window.L;
      const mapContainer = mapRef.current;
      
      // Verificação básica - o ResizeObserver já garantiu que tem dimensões
      const rect = mapContainer.getBoundingClientRect();
      console.log('🔍 Verificando dimensões do container:', { width: rect.width, height: rect.height });
      
      if (rect.width === 0 || rect.height === 0) {
        console.warn('⚠️ Container do mapa ainda não tem dimensões adequadas');
        setMapLoading(false);
        return;
      }

      console.log('✅ Inicializando mapa com dimensões:', { width: rect.width, height: rect.height });
      
      // Criar novo mapa
      console.log('🗺️ Criando instância do mapa Leaflet...');
      mapInstanceRef.current = L.map(mapContainer, {
        center: [-22.9068, -43.1729],
        zoom: 12,
        zoomControl: true,
        attributionControl: true
      });
      console.log('✅ Instância do mapa criada:', mapInstanceRef.current);
      
      // Adicionar camada de tiles
      console.log('🌍 Adicionando camada de tiles...');
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
      }).addTo(mapInstanceRef.current);
      console.log('✅ Camada de tiles adicionada');

      // Aguardar o mapa estar pronto antes de adicionar marcadores
      console.log('⏳ Aguardando mapa estar pronto...');
      mapInstanceRef.current.whenReady(() => {
        console.log('🎉 Mapa está pronto!');
        // Marcar mapa como carregado
        setMapLoading(false);
        console.log('✅ Mapa inicializado com sucesso');
        
        // Adicionar marcadores iniciais se houver resultados
        if (results.length > 0) {
          console.log('📍 Adicionando marcadores iniciais...');
          updateMapMarkers();
        } else {
          console.log('ℹ️ Nenhum resultado para adicionar marcadores');
        }
      });

    } catch (error) {
      console.error('❌ Erro ao inicializar mapa:', error);
      console.error('Stack trace:', error.stack);
      setMapLoading(false);
    }
  };

  // Função para atualizar marcadores quando os resultados mudarem
  const updateMapMarkers = () => {
    if (!mapInstanceRef.current || !window.L) return;

    const L = window.L;
    
    // Limpar marcadores existentes
    mapInstanceRef.current.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        mapInstanceRef.current.removeLayer(layer);
      }
    });

        // Criar ícones personalizados para diferentes status
        const iconEncontrado = L.icon({
          iconUrl: '/img/PinMap.png',
          iconSize: [35, 35], // Tamanho quadrado para manter proporção
          iconAnchor: [17, 17], // Centralizado
          popupAnchor: [0, -17],
          shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
          shadowSize: [35, 35],
          shadowAnchor: [17, 17] // Centralizado com o ícone
        });

        const iconPerdido = L.icon({
          iconUrl: '/img/PinMap.png',
          iconSize: [35, 35], // Tamanho quadrado para manter proporção
          iconAnchor: [17, 17], // Centralizado
          popupAnchor: [0, -17],
          shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
          shadowSize: [35, 35],
          shadowAnchor: [17, 17], // Centralizado com o ícone
          className: 'marker-perdido'
        });

    // Adicionar novos marcadores
    results.forEach(pet => {
      const icon = pet.status === 'encontrado' ? iconEncontrado : iconPerdido;
      const marker = L.marker([pet.lat, pet.lng], { icon }).addTo(mapInstanceRef.current);
      
      // Adicionar classe CSS baseada no status
      const markerElement = marker.getElement();
      if (markerElement) {
        markerElement.classList.add(`marker-${pet.status}`);
      }
      
      marker.bindPopup(`
        <div class="map-popup">
          <h4>${pet.nome}</h4>
          <p><strong>Espécie:</strong> ${pet.especie}</p>
          <p><strong>Status:</strong> ${pet.status === 'encontrado' ? 'Encontrado' : 'Perdido'}</p>
          <p><strong>Local:</strong> ${pet.localizacao}</p>
          <button onclick="selectPet(${pet.id})" class="btn-map">Ver Detalhes</button>
        </div>
      `);
    });

    // Atualizar função global para selecionar pet
    window.selectPet = (petId) => {
      const pet = results.find(p => p.id === petId);
      if (pet) {
        setSelectedPet(pet);
      }
    };
  };

  // Atualizar marcadores quando os resultados mudarem
  useEffect(() => {
    if (mapInstanceRef.current && results.length > 0) {
      updateMapMarkers();
    }
  }, [results]);

  return (
    <div className="search-page">
      <div className="search-container">
        {/* Header da busca */}
        <div className="search-header">
          <h1 className="search-title">Encontre seu Pet</h1>
          <p className="search-subtitle">Use os filtros abaixo para encontrar pets perdidos ou encontrados na sua região</p>
        </div>

        {/* Formulário de busca */}
        <form className="search-form" onSubmit={handleSearch}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="localizacao">
                <i className="fas fa-map-marker-alt"></i>
                Localização
              </label>
              <input 
                id="localizacao"
                type="text" 
                name="localizacao"
                placeholder="Ex: Rio de Janeiro, Centro"
                value={searchData.localizacao}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="especie">
                <i className="fas fa-paw"></i>
                Espécie
              </label>
              <select 
                id="especie"
                name="especie"
                value={searchData.especie}
                onChange={handleInputChange}
              >
                <option value="">Todas as espécies</option>
                {especies.map(especie => (
                  <option key={especie} value={especie}>{especie}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="cor">
                <i className="fas fa-palette"></i>
                Cor
              </label>
              <select 
                id="cor"
                name="cor"
                value={searchData.cor}
                onChange={handleInputChange}
              >
                <option value="">Todas as cores</option>
                {cores.map(cor => (
                  <option key={cor} value={cor}>{cor}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="porte">
                <i className="fas fa-ruler"></i>
                Porte
              </label>
              <select 
                id="porte"
                name="porte"
                value={searchData.porte}
                onChange={handleInputChange}
              >
                <option value="">Todos os portes</option>
                {portes.map(porte => (
                  <option key={porte} value={porte}>{porte}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">
                <i className="fas fa-info-circle"></i>
                Status
              </label>
              <select 
                id="status"
                name="status"
                value={searchData.status}
                onChange={handleInputChange}
              >
                <option value="todos">Todos</option>
                <option value="perdido">Perdido</option>
                <option value="encontrado">Encontrado</option>
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-search">
              <i className="fas fa-search"></i>
              Buscar
            </button>
            <button type="button" className="btn-clear" onClick={clearFilters}>
              <i className="fas fa-times"></i>
              Limpar
            </button>
            <button type="button" className="btn-load-all" onClick={loadAllPets}>
              <i className="fas fa-list"></i>
              Carregar Todos os Pets
            </button>
          </div>
        </form>

        {/* Resultados */}
        <div className="search-results">
          {results.length > 0 ? (
            <>
              <div className="results-header">
                <h2>Resultados da Busca ({results.length})</h2>
                <div className="view-controls">
                  <button 
                    className={`view-btn ${!showMap ? 'active' : ''}`}
                    onClick={() => setShowMap(false)}
                  >
                    <i className="fas fa-list"></i>
                    Lista
                  </button>
                  <button 
                    className={`view-btn ${showMap ? 'active' : ''}`}
                    onClick={() => setShowMap(true)}
                  >
                    <i className="fas fa-map"></i>
                    Mapa
                  </button>
                </div>
              </div>

              {!showMap ? (
                <div className="results-grid">
                  {results.map(pet => (
                    <div key={pet.id} className="pet-card" onClick={() => setSelectedPet(pet)}>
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
              ) : (
                  <div className="map-container">
                  {mapLoading && (
                    <div className="map-loading">
                      <i className="fas fa-spinner fa-spin"></i>
                      <p>Carregando mapa...</p>
                      <small>Se o mapa não carregar, tente atualizar a página</small>
                    </div>
                  )}
                  <div 
                    ref={mapRef} 
                    className="map" 
                    style={{ 
                      display: mapLoading ? 'none' : 'block',
                      minHeight: '500px'
                    }}
                  ></div>
                  
                  {/* Botão de refresh do mapa */}
                  <button className="map-refresh-btn" onClick={refreshMap} title="Atualizar mapa">
                    <i className="fas fa-sync-alt"></i>
                  </button>
                  
                  {/* Botão de debug temporário */}
                  <button 
                    className="map-debug-btn" 
                    onClick={debugMapContainer} 
                    title="Debug do container"
                    style={{
                      position: 'absolute',
                      top: '20px',
                      right: '20px',
                      background: '#ff6b6b',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50%',
                      width: '40px',
                      height: '40px',
                      cursor: 'pointer',
                      zIndex: 1001
                    }}
                  >
                    🐛
                  </button>
                  
                  {/* Legenda do mapa */}
                  <div className="map-legend">
                    <h4>Legenda:</h4>
                    <div className="legend-item">
                      <div className="legend-marker encontrado"></div>
                      <span>Pet Encontrado</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-marker perdido"></div>
                      <span>Pet Perdido</span>
                    </div>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="no-results">
              <i className="fas fa-search"></i>
              <h3>Nenhum resultado encontrado</h3>
              <p>Tente ajustar os filtros de busca ou limpar todos os filtros para ver todos os pets</p>
            </div>
          )}
        </div>

        {/* Modal de detalhes */}
        {selectedPet && (
          <div className="modal-overlay" onClick={() => setSelectedPet(null)}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3>Detalhes do Pet</h3>
                <button className="modal-close" onClick={() => setSelectedPet(null)}>
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <div className="modal-body">
                <div className="pet-details">
                  <div className="pet-avatar-large">
                    {selectedPet.especie === 'Cachorro' ? '🐕' : '🐱'}
                  </div>
                  <div className="pet-details-info">
                    <h4>{selectedPet.nome}</h4>
                    <div className="detail-row">
                      <span className="label">Espécie:</span>
                      <span className="value">{selectedPet.especie}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Cor:</span>
                      <span className="value">{selectedPet.cor}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Porte:</span>
                      <span className="value">{selectedPet.porte}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Status:</span>
                      <span className={`value status-${selectedPet.status}`}>
                        {selectedPet.status === 'encontrado' ? 'Encontrado' : 'Perdido'}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Localização:</span>
                      <span className="value">{selectedPet.localizacao}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Data:</span>
                      <span className="value">{new Date(selectedPet.data).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Descrição:</span>
                      <span className="value">{selectedPet.descricao}</span>
                    </div>
                    <div className="detail-row">
                      <span className="label">Contato:</span>
                      <span className="value">{selectedPet.contato}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn-contact">
                  <i className="fas fa-phone"></i>
                  Entrar em Contato
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
