export function isValidEmail(email: string): boolean {
    // 1.c Aucun espace [cite: 35]
    for (let i = 0; i < email.length; i++) {
        if (email[i] === ' ') return false;
    }

    // 1.a Au moins un @ [cite: 32]
    const atIndex = email.indexOf('@');
    if (atIndex === -1) return false;

    // 1.d Texte avant et après le @ [cite: 36]
    if (atIndex === 0 || atIndex === email.length - 1 || email.lastIndexOf('@') !== atIndex) {
        return false;
    }

    const domain = email.substring(atIndex + 1);

    // 1.b Au moins un point dans le domaine ET pas le dernier caractère [cite: 33]
    const dotIndex = domain.indexOf('.');
    if (dotIndex === -1 || domain.endsWith('.')) {
        return false;
    }

    return true;
}