import { CpfPipe } from './cpf-pipe';

describe('CpfPipe', () => {
  const pipe = new CpfPipe();

  it('create an instance', () => {
    expect(pipe).toBeTruthy();
  });

  it('deve formatar um CPF com 11 números', () => {
    expect(pipe.transform('12345678910')).toBe('123.456.789-10');
  });

  it('deve devolver o valor original se não tiver 11 números', () => {
    expect(pipe.transform('123')).toBe('123');
  });
});
