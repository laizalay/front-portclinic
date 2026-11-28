// O "molde" de um paciente. Os nomes dos campos precisam ser IGUAIS aos do JSON do back-end.
export interface Paciente {
  id?: number; // "?" = opcional: um paciente novo ainda não tem id
  nome: string;
  cpf: string; // só números, ex.: "12345678910"
  dataNascimento: string; // formato AAAA-MM-DD, ex.: "1987-04-18"
  telefone: string;
  email: string;
  endereco: string;
}

