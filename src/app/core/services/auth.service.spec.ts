import { isValidOptionalUptcEmail } from './auth.service';

describe('isValidOptionalUptcEmail', () => {
  it('accepts empty values and valid @uptc.edu.co addresses', () => {
    expect(isValidOptionalUptcEmail('')).toBe(true);
    expect(isValidOptionalUptcEmail('   ')).toBe(true);
    expect(isValidOptionalUptcEmail('ana.perez05@uptc.edu.co')).toBe(true);
    expect(isValidOptionalUptcEmail(' Ana.Perez@UPTC.EDU.CO ')).toBe(true);
  });

  it('rejects non-UPTC domains and malformed local parts', () => {
    expect(isValidOptionalUptcEmail('ana@gmail.com')).toBe(false);
    expect(isValidOptionalUptcEmail('ana@mail.uptc.edu.co')).toBe(false);
    expect(isValidOptionalUptcEmail('ana..perez@uptc.edu.co')).toBe(false);
    expect(isValidOptionalUptcEmail('@uptc.edu.co')).toBe(false);
    expect(isValidOptionalUptcEmail('sin-arroba')).toBe(false);
  });
});
