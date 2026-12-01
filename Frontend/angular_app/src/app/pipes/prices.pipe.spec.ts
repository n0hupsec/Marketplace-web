import { PricesPipe } from './prices.pipe';

describe('PricesPipe', () => {
  const pipe = new PricesPipe();

  it('formatea con dos decimales, coma decimal y símbolo de euro', () => {
    expect(pipe.transform(912.989)).toBe('912,99 €');
  });

  it('usa el punto como separador de miles', () => {
    expect(pipe.transform(1234.5)).toBe('1.234,50 €');
  });

  it('respeta el signo en valores negativos', () => {
    expect(pipe.transform(-5)).toBe('-5,00 €');
  });
});
