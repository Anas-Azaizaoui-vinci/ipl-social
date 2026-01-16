import { isValidEmail } from './emailChecker';

test('Validation complète des emails pour Anas (TDD)', () => {
    expect(isValidEmail('anas@gmail.com')).toBe(true);    // Valide
    expect(isValidEmail('anas.gmail.com')).toBe(false);   // Règle a: pas de @ [cite: 32]
    expect(isValidEmail('anas@gmailcom')).toBe(false);    // Règle b: pas de point [cite: 33]
    expect(isValidEmail('anas@gmail.')).toBe(false);      // Règle b: point à la fin [cite: 33]
    expect(isValidEmail('anas @gmail.com')).toBe(false);  // Règle c: espace [cite: 35]
    expect(isValidEmail('@gmail.com')).toBe(false);       // Règle d: rien avant @ [cite: 36]
    expect(isValidEmail('anas@')).toBe(false);            // Règle d: rien après @ [cite: 36]
});