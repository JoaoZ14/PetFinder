// Dados mockados para teste da aplicação PetFinder

export const mockPets = [
  {
    id: 1,
    nome: 'Rex',
    especie: 'Cachorro',
    cor: 'Marrom',
    raca: 'Pastor Alemão',
    porte: 'Grande',
    localizacao: 'Centro',
    status: 'encontrado',
    lat: -22.9068,
    lng: -43.1729,
    data: '2025-01-15',
    descricao: 'Cachorro encontrado próximo ao shopping, muito dócil e brincalhão. Estava perdido na rua e foi resgatado por uma pessoa que o levou para casa temporariamente.',
    contato: '(21) 99999-9999',
    nomeContato: 'Maria Silva',
    endereco: 'Rua das Flores, 123 - Centro',
    foto: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=300&fit=crop&crop=face', // Pastor Alemão
    idade: '3 anos',
    sexo: 'Macho',
    vacinado: true,
    castrado: false,
    observacoes: 'Usa coleira azul, muito carinhoso com crianças'
  },
  {
    id: 2,
    nome: 'Mia',
    especie: 'Gato',
    cor: 'Branco',
    raca: 'SRD',
    porte: 'Pequeno',
    localizacao: 'Bairro Norte',
    status: 'perdido',
    lat: -22.9200,
    lng: -43.1800,
    data: '2025-01-14',
    descricao: 'Gato perdido, muito dócil e carinhoso. Sumiu de casa ontem e a família está muito preocupada. Ele tem medo de barulhos altos.',
    contato: '(21) 88888-8888',
    nomeContato: 'João Santos',
    endereco: 'Av. Principal, 456 - Bairro Norte',
    foto: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&h=300&fit=crop&crop=face', // Gato branco
    idade: '2 anos',
    sexo: 'Fêmea',
    vacinado: true,
    castrado: true,
    observacoes: 'Usa coleira rosa, responde pelo nome Mia'
  },
  {
    id: 3,
    nome: 'Luna',
    especie: 'Gato',
    cor: 'Preto',
    raca: 'Siamês',
    porte: 'Médio',
    localizacao: 'Centro',
    status: 'encontrado',
    lat: -22.9100,
    lng: -43.1700,
    data: '2025-01-13',
    descricao: 'Gata encontrada na praça, muito elegante e independente. Estava sozinha e foi levada para um abrigo temporário.',
    contato: '(21) 77777-7777',
    nomeContato: 'Ana Costa',
    endereco: 'Praça da Liberdade, s/n - Centro',
    foto: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=300&fit=crop&crop=face',
    idade: '4 anos',
    sexo: 'Fêmea',
    vacinado: true,
    castrado: true,
    observacoes: 'Muito elegante, gosta de lugares altos'
  },
  {
    id: 4,
    nome: 'Thor',
    especie: 'Cachorro',
    cor: 'Dourado',
    raca: 'Golden Retriever',
    porte: 'Grande',
    localizacao: 'Zona Sul',
    status: 'perdido',
    lat: -22.9500,
    lng: -43.1900,
    data: '2025-01-12',
    descricao: 'Cachorro perdido, porte grande e muito brincalhão. Sumiu durante um passeio no parque e a família está desesperada.',
    contato: '(21) 66666-6666',
    nomeContato: 'Carlos Oliveira',
    endereco: 'Rua do Parque, 789 - Zona Sul',
    foto: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=300&fit=crop&crop=face',
    idade: '5 anos',
    sexo: 'Macho',
    vacinado: true,
    castrado: true,
    observacoes: 'Muito energético, adora brincar com bolas'
  },
  {
    id: 5,
    nome: 'Bella',
    especie: 'Cachorro',
    cor: 'Branco',
    raca: 'Poodle',
    porte: 'Pequeno',
    localizacao: 'Tijuca',
    status: 'encontrado',
    lat: -22.9300,
    lng: -43.2000,
    data: '2025-01-11',
    descricao: 'Cachorrinha encontrada na rua, muito carinhosa e bem cuidada. Estava com coleira mas sem identificação.',
    contato: '(21) 55555-5555',
    nomeContato: 'Patricia Lima',
    endereco: 'Rua da Tijuca, 321 - Tijuca',
    foto: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=300&fit=crop&crop=face',
    idade: '1 ano',
    sexo: 'Fêmea',
    vacinado: true,
    castrado: false,
    observacoes: 'Muito carinhosa, gosta de colo'
  },
  {
    id: 6,
    nome: 'Max',
    especie: 'Gato',
    cor: 'Tigrado',
    raca: 'SRD',
    porte: 'Médio',
    localizacao: 'Botafogo',
    status: 'perdido',
    lat: -22.9400,
    lng: -43.1800,
    data: '2025-01-10',
    descricao: 'Gato perdido, muito independente e aventureiro. Sumiu de casa há 3 dias e a família está muito preocupada.',
    contato: '(21) 44444-4444',
    nomeContato: 'Roberto Silva',
    endereco: 'Rua de Botafogo, 654 - Botafogo',
    foto: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=300&fit=crop&crop=face',
    idade: '3 anos',
    sexo: 'Macho',
    vacinado: true,
    castrado: true,
    observacoes: 'Muito independente, gosta de explorar'
  },
  {
    id: 7,
    nome: 'Lola',
    especie: 'Cachorro',
    cor: 'Preto',
    raca: 'Labrador',
    porte: 'Grande',
    localizacao: 'Copacabana',
    status: 'encontrado',
    lat: -22.9700,
    lng: -43.1900,
    data: '2025-01-09',
    descricao: 'Cachorra encontrada na praia, muito dócil e brincalhona. Estava perdida e foi resgatada por banhistas.',
    contato: '(21) 33333-3333',
    nomeContato: 'Fernanda Rocha',
    endereco: 'Avenida Atlântica, 1000 - Copacabana',
    foto: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=300&fit=crop&crop=face',
    idade: '2 anos',
    sexo: 'Fêmea',
    vacinado: true,
    castrado: true,
    observacoes: 'Adora água e brincar na praia'
  },
  {
    id: 8,
    nome: 'Simba',
    especie: 'Gato',
    cor: 'Laranja',
    raca: 'Persa',
    porte: 'Médio',
    localizacao: 'Ipanema',
    status: 'perdido',
    lat: -22.9800,
    lng: -43.2000,
    data: '2025-01-08',
    descricao: 'Gato perdido, muito elegante e tranquilo. Sumiu de casa e a família está oferecendo recompensa.',
    contato: '(21) 22222-2222',
    nomeContato: 'Marcos Pereira',
    endereco: 'Rua Visconde de Pirajá, 500 - Ipanema',
    foto: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=300&fit=crop&crop=face',
    idade: '6 anos',
    sexo: 'Macho',
    vacinado: true,
    castrado: true,
    observacoes: 'Muito elegante, gosta de lugares confortáveis'
  }
];

export const mockUsers = [
  {
    id: 1,
    nome: 'João da Silva',
    email: 'joao@email.com',
    telefone: '(21) 99999-9999',
    endereco: 'Rua das Flores, 123 - Centro',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    cep: '20000-000',
    avatar: null,
    dataCadastro: '2025-01-01',
    petsCadastrados: [1, 2],
    petsEncontrados: [3]
  },
  {
    id: 2,
    nome: 'Maria Santos',
    email: 'maria@email.com',
    telefone: '(21) 88888-8888',
    endereco: 'Av. Principal, 456 - Bairro Norte',
    cidade: 'Rio de Janeiro',
    estado: 'RJ',
    cep: '21000-000',
    avatar: null,
    dataCadastro: '2025-01-02',
    petsCadastrados: [4, 5],
    petsEncontrados: [6]
  }
];

export const mockAlerts = [
  {
    id: 1,
    titulo: 'Rex foi encontrado no Centro',
    mensagem: 'O cachorro Rex foi visto no centro de Quatis. Ele está seguro e foi levado para um abrigo temporário.',
    tipo: 'encontrado',
    data: '2025-01-15T10:30:00',
    lida: false,
    petId: 1,
    usuarioId: 1
  },
  {
    id: 2,
    titulo: 'Nova notificação de pet desaparecido',
    mensagem: 'Um gato branco foi reportado como perdido em Volta Redonda. Verifique se é o seu pet.',
    tipo: 'perdido',
    data: '2025-01-14T15:45:00',
    lida: false,
    petId: 2,
    usuarioId: 2
  },
  {
    id: 3,
    titulo: 'Alerta: Gato encontrado próximo ao Parque Municipal',
    mensagem: 'Uma gata preta foi encontrada próxima ao Parque Municipal. Ela está em segurança.',
    tipo: 'encontrado',
    data: '2025-01-13T09:15:00',
    lida: true,
    petId: 3,
    usuarioId: 1
  },
  {
    id: 4,
    titulo: 'Cachorro perdido na Zona Sul',
    mensagem: 'Um Golden Retriever foi reportado como perdido na Zona Sul. Ajude a encontrá-lo!',
    tipo: 'perdido',
    data: '2025-01-12T14:20:00',
    lida: false,
    petId: 4,
    usuarioId: 2
  },
  {
    id: 5,
    titulo: 'Poodle encontrada na Tijuca',
    mensagem: 'Uma cachorrinha Poodle foi encontrada na Tijuca. Ela está bem e aguarda o dono.',
    tipo: 'encontrado',
    data: '2025-01-11T11:00:00',
    lida: true,
    petId: 5,
    usuarioId: 1
  }
];

export const mockEstatisticas = {
  totalPets: 8,
  petsEncontrados: 4,
  petsPerdidos: 4,
  familiasFelizes: 12,
  cidadesAtendidas: 8,
  usuariosCadastrados: 156,
  alertasAtivos: 3,
  taxaSucesso: 85
};

export const mockCidades = [
  'Rio de Janeiro',
  'São Paulo',
  'Belo Horizonte',
  'Salvador',
  'Brasília',
  'Fortaleza',
  'Manaus',
  'Curitiba'
];

export const mockEspecies = [
  'Cachorro',
  'Gato',
  'Pássaro',
  'Coelho',
  'Hamster',
  'Porquinho da Índia',
  'Tartaruga',
  'Peixe'
];

export const mockCores = [
  'Marrom',
  'Preto',
  'Branco',
  'Dourado',
  'Cinza',
  'Tigrado',
  'Laranja',
  'Branco e Preto',
  'Tricolor',
  'Caramelo'
];

export const mockPortes = [
  'Pequeno',
  'Médio',
  'Grande'
];

export const mockRacas = {
  'Cachorro': [
    'Pastor Alemão',
    'Golden Retriever',
    'Labrador',
    'Poodle',
    'Bulldog',
    'Beagle',
    'Rottweiler',
    'SRD'
  ],
  'Gato': [
    'Siamês',
    'Persa',
    'Maine Coon',
    'Angorá',
    'Ragdoll',
    'SRD'
  ]
};

// Funções utilitárias para trabalhar com os dados mockados
export const getPetsByStatus = (status) => {
  return mockPets.filter(pet => pet.status === status);
};

export const getPetsByEspecie = (especie) => {
  return mockPets.filter(pet => pet.especie === especie);
};

export const getPetsByLocalizacao = (localizacao) => {
  return mockPets.filter(pet => 
    pet.localizacao.toLowerCase().includes(localizacao.toLowerCase())
  );
};

export const getPetsByFiltros = (filtros) => {
  return mockPets.filter(pet => {
    const matchLocalizacao = !filtros.localizacao || 
      pet.localizacao.toLowerCase().includes(filtros.localizacao.toLowerCase());
    
    const matchEspecie = !filtros.especie || pet.especie === filtros.especie;
    const matchCor = !filtros.cor || pet.cor === filtros.cor;
    const matchPorte = !filtros.porte || pet.porte === filtros.porte;
    const matchStatus = filtros.status === 'todos' || pet.status === filtros.status;
    
    return matchLocalizacao && matchEspecie && matchCor && matchPorte && matchStatus;
  });
};

export const getAlertsNaoLidas = () => {
  return mockAlerts.filter(alert => !alert.lida);
};

export const getPetById = (id) => {
  return mockPets.find(pet => pet.id === id);
};

export const getUserById = (id) => {
  return mockUsers.find(user => user.id === id);
};

export const getAlertById = (id) => {
  return mockAlerts.find(alert => alert.id === id);
};
