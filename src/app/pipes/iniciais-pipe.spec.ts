import { IniciaisPipe } from './iniciais-pipe';

describe('IniciaisPipe', () => {
  const pipe = new IniciaisPipe();

  it('deve pegar as duas primeiras iniciais', () => {
    expect(pipe.transform('Ana Beatriz Souza')).toBe('AB');
  });

  it('deve ignorar Dr. e Dra.', () => {
    expect(pipe.transform('Dra. Mariana Oliveira')).toBe('MO');
    expect(pipe.transform('Dr. Rafael Santos')).toBe('RS');
  });
});
