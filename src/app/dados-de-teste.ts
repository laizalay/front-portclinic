import { Agendamento } from './models/agendamento';
import { Paciente } from './models/paciente';
import { Profissional } from './models/profissional';
import { hoje, somarDias } from './utils/agenda';

// Dados de exemplo, os mesmos do protótipo do Figma.

export const PACIENTES_TESTE: Paciente[] = [
  {
    id: 1,
    nome: 'Ana Beatriz Souza',
    cpf: '12345678910',
    dataNascimento: '1987-04-18',
    telefone: '(81) 99842-1102',
    email: 'ana.souza@exemplo.com',
    endereco: 'Rua das Palmeiras, 120, Recife, PE',
  },
  {
    id: 2,
    nome: 'Carlos Eduardo Lima',
    cpf: '98765432100',
    dataNascimento: '1978-11-03',
    telefone: '(81) 99126-0455',
    email: 'carlos.lima@exemplo.com',
    endereco: 'Av. Boa Viagem, 845, Recife, PE',
  },
  {
    id: 3,
    nome: 'Fernanda Martins Costa',
    cpf: '45678912322',
    dataNascimento: '1993-08-25',
    telefone: '(81) 98771-2360',
    email: 'fernanda.costa@exemplo.com',
    endereco: 'Rua do Sol, 46, Olinda, PE',
  },
  {
    id: 4,
    nome: 'João Pedro Nascimento',
    cpf: '74185296344',
    dataNascimento: '2016-01-12',
    telefone: '(81) 99602-7781',
    email: 'joao.nascimento@exemplo.com',
    endereco: 'Rua Aurora, 231, Recife, PE',
  },
  {
    id: 5,
    nome: 'Márcia Regina Alves',
    cpf: '36925814755',
    dataNascimento: '1965-06-30',
    telefone: '(81) 98430-6672',
    email: 'marcia.alves@exemplo.com',
    endereco: 'Rua das Flores, 98, Jaboatão, PE',
  },
];

export const PROFISSIONAIS_TESTE: Profissional[] = [
  {
    id: 1,
    nome: 'Dra. Mariana Oliveira',
    especialidade: 'Cardiologia',
    registro: 'CRM-PE 18234',
    telefone: '(81) 3342-8090',
    email: 'mariana.oliveira@clinica.com',
    ativo: true,
  },
  {
    id: 2,
    nome: 'Dr. Rafael Santos',
    especialidade: 'Ortopedia',
    registro: 'CRM-PE 21450',
    telefone: '(81) 3342-8091',
    email: 'rafael.santos@clinica.com',
    ativo: true,
  },
  {
    id: 3,
    nome: 'Dra. Camila Ferreira',
    especialidade: 'Pediatria',
    registro: 'CRM-PE 19782',
    telefone: '(81) 3342-8092',
    email: 'camila.ferreira@clinica.com',
    ativo: true,
  },
  {
    id: 4,
    nome: 'Dr. Lucas Almeida',
    especialidade: 'Clínico Geral',
    registro: 'CRM-PE 22691',
    telefone: '(81) 3342-8093',
    email: 'lucas.almeida@clinica.com',
    ativo: true,
  },
  {
    id: 5,
    nome: 'Dra. Helena Paiva',
    especialidade: 'Dermatologia',
    registro: 'CRM-PE 20118',
    telefone: '(81) 3342-8094',
    email: 'helena.paiva@clinica.com',
    ativo: false,
  },
];

// As datas são calculadas a partir de hoje, para o dashboard sempre ter dados do dia
const [ana, carlos, fernanda, joao, marcia] = PACIENTES_TESTE;
const [mariana, rafael, camila, lucas, helena] = PROFISSIONAIS_TESTE;

export const AGENDAMENTOS_TESTE: Agendamento[] = [
  {
    id: 1,
    paciente: ana,
    profissional: mariana,
    data: hoje(),
    hora: '08:00',
    status: 'AGENDADO',
  },
  {
    id: 2,
    paciente: carlos,
    profissional: rafael,
    data: hoje(),
    hora: '09:00',
    status: 'AGENDADO',
  },
  {
    id: 3,
    paciente: joao,
    profissional: camila,
    data: hoje(),
    hora: '10:00',
    status: 'CONCLUIDO',
  },
  {
    id: 4,
    paciente: fernanda,
    profissional: lucas,
    data: somarDias(hoje(), 1),
    hora: '14:00',
    status: 'AGENDADO',
  },
  {
    id: 5,
    paciente: marcia,
    profissional: helena,
    data: somarDias(hoje(), -1),
    hora: '15:00',
    status: 'CANCELADO',
  },
];
