import { HomeGuide } from '@domain/entities/home-guide.model';

export const MOCK_HOME_GUIDES: HomeGuide[] = [
  {
    id: 'guide-001',
    title: '¿Cómo encender el calefont?',
    category: 'APPLIANCES',
    description: 'Guía paso a paso para encender y regular el calefont de tu departamento.',
    content:
      'El calefont instalado en su departamento es un modelo Junkers Hydropower. ' +
      'Para encenderlo correctamente, siga los pasos indicados a continuación.',
    steps: [
      { stepNumber: 1, title: 'Abrir la llave de gas', description: 'Gire la perilla de gas a posición ON.' },
      { stepNumber: 2, title: 'Abrir agua caliente', description: 'Abra cualquier llave de agua caliente para activar el encendido automático.' },
      { stepNumber: 3, title: 'Regular temperatura', description: 'Use la perilla de temperatura para ajustar entre 35°C y 60°C.' },
    ],
    tags: ['calefont', 'gas', 'agua caliente'],
    createdAt: new Date('2025-01-15'),
    updatedAt: new Date('2025-01-15'),
  },
  {
    id: 'guide-002',
    title: 'Reciclaje y basura',
    category: 'GENERAL',
    description: 'Horarios y ubicación de los puntos de reciclaje del edificio.',
    content:
      'El edificio cuenta con puntos de reciclaje en el piso -1. ' +
      'Los horarios de retiro de basura son: lunes, miércoles y viernes de 08:00 a 10:00.',
    tags: ['reciclaje', 'basura', 'horarios'],
    createdAt: new Date('2025-01-15'),
    updatedAt: new Date('2025-06-01'),
  },
  {
    id: 'guide-003',
    title: 'Qué hacer en caso de corte eléctrico',
    category: 'EMERGENCY',
    description: 'Procedimientos de emergencia ante cortes de electricidad.',
    content:
      'En caso de corte eléctrico, el edificio cuenta con generador de emergencia que alimenta ' +
      'ascensores, luces de pasillo y bombas de agua. Mantenga una linterna accesible en su departamento.',
    steps: [
      { stepNumber: 1, title: 'Mantener la calma', description: 'El generador de emergencia se activa en 30 segundos.' },
      { stepNumber: 2, title: 'Desconectar equipos sensibles', description: 'Desenchufe computadores y equipos electrónicos.' },
      { stepNumber: 3, title: 'Contactar conserjería', description: 'Llame al interno 100 para reportar el corte.' },
    ],
    tags: ['emergencia', 'electricidad', 'corte'],
    createdAt: new Date('2025-02-01'),
    updatedAt: new Date('2025-02-01'),
  },
  {
    id: 'guide-004',
    title: 'Uso de la lavadora/secadora',
    category: 'APPLIANCES',
    description: 'Manual de uso de la lavadora-secadora incluida en su departamento.',
    content:
      'Su departamento incluye una lavadora-secadora Samsung EcoBubble. ' +
      'Consulte los ciclos de lavado recomendados y los programas de secado.',
    tags: ['lavadora', 'secadora', 'electrodomésticos'],
    createdAt: new Date('2025-01-15'),
    updatedAt: new Date('2025-01-15'),
  },
];
