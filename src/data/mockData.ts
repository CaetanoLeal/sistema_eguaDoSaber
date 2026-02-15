// Mock data for the cursinho system

export interface Materia {
  id: string;
  nome: string;
  descricao: string;
  carga_horaria: number;
  professor_id: string;
  status: "ativa" | "inativa";
}

export interface Conteudo {
  id: string;
  materia_id: string;
  nome_conteudo: string;
  descricao: string;
  ordem_exibicao: number;
}

export interface Modulo {
  id: string;
  conteudo_id: string;
  titulo_modulo: string;
  descricao: string;
  ordem: number;
}

export interface Material {
  id: string;
  materia_id: string;
  conteudo_id: string;
  modulo_id?: string;
  titulo: string;
  tipo: "PDF" | "Apostila" | "Atividade" | "Exercício" | "Vídeo" | "Link";
  arquivo_url: string;
  descricao: string;
  data_upload: string;
}

export interface Professor {
  id: string;
  nome: string;
  especialidade: string;
  telefone: string;
  email: string;
}

export interface Turma {
  id: string;
  nome: string;
  turno: "Manhã" | "Tarde" | "Noite";
  ano: number;
}

export interface Aluno {
  id: string;
  nome: string;
  cpf: string;
  data_nascimento: string;
  telefone: string;
  email: string;
  turma_id: string;
  status: "ativo" | "inativo";
}

export interface Presenca {
  id: string;
  aluno_id: string;
  turma_id: string;
  materia_id: string;
  data: string;
  status: "presente" | "falta" | "justificado";
}

export interface Nota {
  id: string;
  aluno_id: string;
  materia_id: string;
  tipo_avaliacao: string;
  nota: number;
  data: string;
}

export const professores: Professor[] = [
  { id: "p1", nome: "Prof. Ana Silva", especialidade: "Biologia", telefone: "(11) 99999-0001", email: "ana@cursinho.com" },
  { id: "p2", nome: "Prof. Carlos Santos", especialidade: "Matemática", telefone: "(11) 99999-0002", email: "carlos@cursinho.com" },
  { id: "p3", nome: "Prof. Maria Oliveira", especialidade: "Português", telefone: "(11) 99999-0003", email: "maria@cursinho.com" },
  { id: "p4", nome: "Prof. João Pereira", especialidade: "Física", telefone: "(11) 99999-0004", email: "joao@cursinho.com" },
  { id: "p5", nome: "Prof. Fernanda Lima", especialidade: "Química", telefone: "(11) 99999-0005", email: "fernanda@cursinho.com" },
];

export const materias: Materia[] = [
  { id: "m1", nome: "Biologia", descricao: "Ciências biológicas e ecologia", carga_horaria: 120, professor_id: "p1", status: "ativa" },
  { id: "m2", nome: "Matemática", descricao: "Álgebra, geometria e trigonometria", carga_horaria: 160, professor_id: "p2", status: "ativa" },
  { id: "m3", nome: "Português", descricao: "Gramática, literatura e redação", carga_horaria: 140, professor_id: "p3", status: "ativa" },
  { id: "m4", nome: "Física", descricao: "Mecânica, termodinâmica e óptica", carga_horaria: 120, professor_id: "p4", status: "ativa" },
  { id: "m5", nome: "Química", descricao: "Química orgânica e inorgânica", carga_horaria: 120, professor_id: "p5", status: "ativa" },
];

export const conteudos: Conteudo[] = [
  { id: "c1", materia_id: "m1", nome_conteudo: "Sistema Cardiovascular", descricao: "Coração, vasos e circulação", ordem_exibicao: 1 },
  { id: "c2", materia_id: "m1", nome_conteudo: "Sistema Nervoso", descricao: "Neurônios e sistema nervoso central", ordem_exibicao: 2 },
  { id: "c3", materia_id: "m1", nome_conteudo: "Ecologia", descricao: "Ecossistemas e cadeias alimentares", ordem_exibicao: 3 },
  { id: "c4", materia_id: "m2", nome_conteudo: "Funções", descricao: "Funções de 1º e 2º grau", ordem_exibicao: 1 },
  { id: "c5", materia_id: "m2", nome_conteudo: "Geometria Plana", descricao: "Áreas e perímetros", ordem_exibicao: 2 },
  { id: "c6", materia_id: "m3", nome_conteudo: "Interpretação de Texto", descricao: "Compreensão e análise textual", ordem_exibicao: 1 },
  { id: "c7", materia_id: "m4", nome_conteudo: "Cinemática", descricao: "MRU e MRUV", ordem_exibicao: 1 },
  { id: "c8", materia_id: "m5", nome_conteudo: "Estequiometria", descricao: "Cálculos estequiométricos", ordem_exibicao: 1 },
];

export const modulos: Modulo[] = [
  { id: "mod1", conteudo_id: "c1", titulo_modulo: "Introdução ao Sistema Cardiovascular", descricao: "Visão geral", ordem: 1 },
  { id: "mod2", conteudo_id: "c1", titulo_modulo: "Ciclo Cardíaco", descricao: "Sístole e diástole", ordem: 2 },
  { id: "mod3", conteudo_id: "c4", titulo_modulo: "Função Afim", descricao: "y = ax + b", ordem: 1 },
  { id: "mod4", conteudo_id: "c4", titulo_modulo: "Função Quadrática", descricao: "y = ax² + bx + c", ordem: 2 },
  { id: "mod5", conteudo_id: "c7", titulo_modulo: "MRU - Movimento Retilíneo Uniforme", descricao: "Velocidade constante", ordem: 1 },
];

export const materiais: Material[] = [
  { id: "mat1", materia_id: "m1", conteudo_id: "c1", modulo_id: "mod1", titulo: "Apostila - Sistema Cardiovascular", tipo: "Apostila", arquivo_url: "#", descricao: "Material completo", data_upload: "2025-02-10" },
  { id: "mat2", materia_id: "m1", conteudo_id: "c1", titulo: "Videoaula - Coração", tipo: "Vídeo", arquivo_url: "#", descricao: "Aula em vídeo", data_upload: "2025-02-11" },
  { id: "mat3", materia_id: "m2", conteudo_id: "c4", modulo_id: "mod3", titulo: "Exercícios - Função Afim", tipo: "Exercício", arquivo_url: "#", descricao: "Lista de exercícios", data_upload: "2025-02-12" },
  { id: "mat4", materia_id: "m4", conteudo_id: "c7", titulo: "PDF - Cinemática", tipo: "PDF", arquivo_url: "#", descricao: "Resumo teórico", data_upload: "2025-02-13" },
];

export const turmas: Turma[] = [
  { id: "t1", nome: "Turma A - Intensivo", turno: "Manhã", ano: 2025 },
  { id: "t2", nome: "Turma B - Regular", turno: "Tarde", ano: 2025 },
  { id: "t3", nome: "Turma C - Noturno", turno: "Noite", ano: 2025 },
];

export const alunos: Aluno[] = [
  { id: "a1", nome: "Lucas Mendes", cpf: "123.456.789-00", data_nascimento: "2006-03-15", telefone: "(11) 98888-0001", email: "lucas@email.com", turma_id: "t1", status: "ativo" },
  { id: "a2", nome: "Beatriz Costa", cpf: "234.567.890-11", data_nascimento: "2005-07-22", telefone: "(11) 98888-0002", email: "beatriz@email.com", turma_id: "t1", status: "ativo" },
  { id: "a3", nome: "Pedro Almeida", cpf: "345.678.901-22", data_nascimento: "2006-01-10", telefone: "(11) 98888-0003", email: "pedro@email.com", turma_id: "t2", status: "ativo" },
  { id: "a4", nome: "Juliana Ferreira", cpf: "456.789.012-33", data_nascimento: "2005-11-28", telefone: "(11) 98888-0004", email: "juliana@email.com", turma_id: "t2", status: "ativo" },
  { id: "a5", nome: "Rafael Souza", cpf: "567.890.123-44", data_nascimento: "2006-05-03", telefone: "(11) 98888-0005", email: "rafael@email.com", turma_id: "t3", status: "inativo" },
  { id: "a6", nome: "Camila Rodrigues", cpf: "678.901.234-55", data_nascimento: "2005-09-17", telefone: "(11) 98888-0006", email: "camila@email.com", turma_id: "t1", status: "ativo" },
];

export const notas: Nota[] = [
  { id: "n1", aluno_id: "a1", materia_id: "m1", tipo_avaliacao: "Prova 1", nota: 8.5, data: "2025-03-15" },
  { id: "n2", aluno_id: "a1", materia_id: "m2", tipo_avaliacao: "Prova 1", nota: 7.0, data: "2025-03-16" },
  { id: "n3", aluno_id: "a2", materia_id: "m1", tipo_avaliacao: "Prova 1", nota: 9.0, data: "2025-03-15" },
  { id: "n4", aluno_id: "a2", materia_id: "m3", tipo_avaliacao: "Simulado", nota: 8.0, data: "2025-03-20" },
  { id: "n5", aluno_id: "a3", materia_id: "m4", tipo_avaliacao: "Prova 1", nota: 6.5, data: "2025-03-17" },
  { id: "n6", aluno_id: "a4", materia_id: "m2", tipo_avaliacao: "Prova 1", nota: 9.5, data: "2025-03-16" },
];

export const presencas: Presenca[] = [
  { id: "pr1", aluno_id: "a1", turma_id: "t1", materia_id: "m1", data: "2025-03-10", status: "presente" },
  { id: "pr2", aluno_id: "a1", turma_id: "t1", materia_id: "m1", data: "2025-03-11", status: "presente" },
  { id: "pr3", aluno_id: "a1", turma_id: "t1", materia_id: "m1", data: "2025-03-12", status: "falta" },
  { id: "pr4", aluno_id: "a2", turma_id: "t1", materia_id: "m1", data: "2025-03-10", status: "presente" },
  { id: "pr5", aluno_id: "a2", turma_id: "t1", materia_id: "m1", data: "2025-03-11", status: "justificado" },
  { id: "pr6", aluno_id: "a2", turma_id: "t1", materia_id: "m1", data: "2025-03-12", status: "presente" },
  { id: "pr7", aluno_id: "a3", turma_id: "t2", materia_id: "m2", data: "2025-03-10", status: "presente" },
  { id: "pr8", aluno_id: "a3", turma_id: "t2", materia_id: "m2", data: "2025-03-11", status: "falta" },
  { id: "pr9", aluno_id: "a4", turma_id: "t2", materia_id: "m2", data: "2025-03-10", status: "presente" },
];
