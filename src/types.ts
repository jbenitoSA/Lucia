export type Category = 'Jardinería' | 'Enseñanza' | 'Bienestar' | 'Hogar' | 'Mascotas' | 'Tecnología';

export interface Service {
  id: string;
  title: string;
  provider: string;
  rating: number;
  distance: string;
  duration: string;
  category: Category;
  imageUrl: string;
  credits?: number;
}

export interface Activity {
  id: string;
  type: 'received' | 'sent';
  hours: number;
  description: string;
  user: string;
  date: string;
}

export interface Message {
  id: string;
  sender: string;
  text: string;
  timestamp: string;
  isMe: boolean;
  type?: 'text' | 'location';
  location?: {
    address: string;
    mapUrl: string;
  };
}

export const MOCK_SERVICES: Service[] = [
  {
    id: '1',
    title: 'Clase de Yoga Vinyasa',
    provider: 'Elena Rodriguez',
    rating: 4.8,
    distance: '2 km',
    duration: '1 Hora',
    category: 'Bienestar',
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '2',
    title: 'Diseño y Cuidado de Jardín',
    provider: 'Marcos Torres',
    rating: 4.9,
    distance: '5 km',
    duration: '2 Horas',
    category: 'Jardinería',
    imageUrl: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '3',
    title: 'Mentoría de Programación Web',
    provider: 'Sofía López',
    rating: 5.0,
    distance: 'Remoto',
    duration: '1 Hora',
    category: 'Tecnología',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '4',
    title: 'Taller de Pasta Artesanal',
    provider: 'Carlos Pérez',
    rating: 4.7,
    distance: '3 km',
    duration: '1.5 Horas',
    category: 'Hogar',
    imageUrl: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '5',
    title: 'Reparación Técnica de PC',
    provider: 'Jorge García',
    rating: 4.6,
    distance: '4 km',
    duration: '1 Hora',
    category: 'Tecnología',
    imageUrl: 'https://images.unsplash.com/photo-1597733336794-12d05021d510?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: '6',
    title: 'Paseos Caninos Grupales',
    provider: 'Lucía Méndez',
    rating: 4.9,
    distance: '1 km',
    duration: '30 min',
    category: 'Mascotas',
    imageUrl: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=800&q=80',
  },
];

export const MOCK_ACTIVITY: Activity[] = [
  {
    id: 'a1',
    type: 'received',
    hours: 2,
    description: 'Clase de Alemán',
    user: 'Marta R.',
    date: 'Hace 2 días',
  },
  {
    id: 'a2',
    type: 'sent',
    hours: 1.5,
    description: 'Mentoría Figma',
    user: 'David L.',
    date: 'Hace 5 días',
  },
  {
    id: 'a3',
    type: 'received',
    hours: 3,
    description: 'Proyecto Web',
    user: 'DevCorp',
    date: 'Hace 1 semana',
  },
];

export interface Conversation {
  id: string;
  name: string;
  subject: string;
  lastMessage: string;
  time: string;
  imageUrl: string;
  status: 'online' | 'offline';
  messages: Message[];
  serviceDetails: {
    title: string;
    date: string;
    duration: string;
    cost: number;
    description: string;
  };
}

export const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'c1',
    name: 'Elena Rose',
    subject: 'Taller de Jardinería',
    lastMessage: '¡Entendido! Te enviaré la dirección...',
    time: 'Ahora',
    status: 'online',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    messages: [
      {
        id: 'm1',
        sender: 'Elena Rose',
        text: '¡Hola! Me encantaría ayudarte con el taller de jardinería. Tengo disponibilidad este sábado por la mañana. ¿Te parece bien?',
        timestamp: '10:45 AM',
        isMe: false,
      },
      {
        id: 'm2',
        sender: 'Me',
        text: '¡Hola Elena! El sábado me viene perfecto. Podríamos hacerlo en mi patio trasero para practicar directamente.',
        timestamp: '10:48 AM',
        isMe: true,
      },
      {
        id: 'm3',
        sender: 'Elena Rose',
        text: 'Excelente. Te comparto mi ubicación actual para que veas dónde estoy y calcules el tiempo.',
        timestamp: '10:50 AM',
        isMe: false,
      },
      {
        id: 'm4',
        sender: 'Elena Rose',
        text: 'Ubicación compartida',
        timestamp: '10:50 AM',
        isMe: false,
        type: 'location',
        location: {
          address: 'Calle de la Primavera, 12',
          mapUrl: 'https://www.google.com/maps/search/?api=1&query=Calle+de+la+Primavera+12',
        },
      },
    ],
    serviceDetails: {
      title: 'Taller de Jardinería',
      date: 'Sábado, 21 de Octubre',
      duration: '1.5 Horas',
      cost: 1.5,
      description: 'Enfoque en orquídeas y plantas de sombra.'
    }
  },
  {
    id: 'c2',
    name: 'Juan Pérez',
    subject: 'Clases de Guitarra',
    lastMessage: '¿Qué tal el martes a las 18:00?',
    time: 'Ayer',
    status: 'offline',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    messages: [
      {
        id: 'm2-1',
        sender: 'Juan Pérez',
        text: 'Hola, vi que buscas clases de guitarra. Llevo 10 años tocando.',
        timestamp: '09:30 AM',
        isMe: false,
      },
      {
        id: 'm2-2',
        sender: 'Me',
        text: '¡Genial! Me interesa aprender blues. ¿Qué disponibilidad tienes?',
        timestamp: '10:15 AM',
        isMe: true,
      },
      {
        id: 'm2-3',
        sender: 'Juan Pérez',
        text: '¿Qué tal el martes a las 18:00?',
        timestamp: '11:00 AM',
        isMe: false,
      }
    ],
    serviceDetails: {
      title: 'Clases de Guitarra',
      date: 'Martes, 24 de Octubre',
      duration: '1 Hora',
      cost: 1.0,
      description: 'Iniciación al blues y técnica de púa.'
    }
  },
  {
    id: 'c3',
    name: 'Marta Gómez',
    subject: 'Asesoría Contable',
    lastMessage: 'Ya tengo listos los documentos.',
    time: 'Lun',
    status: 'offline',
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
    messages: [
      {
        id: 'm3-1',
        sender: 'Marta Gómez',
        text: 'Hola, puedo ayudarte con tu declaración trimestral.',
        timestamp: '04:20 PM',
        isMe: false,
      },
      {
        id: 'm3-2',
        sender: 'Me',
        text: 'Perfecto, te paso los archivos por email.',
        timestamp: '05:00 PM',
        isMe: true,
      }
    ],
    serviceDetails: {
      title: 'Asesoría Contable',
      date: 'Lunes, 30 de Octubre',
      duration: '2 Horas',
      cost: 2.0,
      description: 'Revisión de facturas y presentación de modelos.'
    }
  }
];
