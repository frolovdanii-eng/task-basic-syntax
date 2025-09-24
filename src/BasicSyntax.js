export function romanToInteger(roman) {
    const romanMap = {
        I: 1,
        V: 5,
        X: 10,
        L: 50,
        C: 100,
        D: 500,
        M: 1000,
    };

    let result = 0;

    for (let i = 0; i < roman.length; i++) {
        const current = romanMap[roman[i]];
        const next = romanMap[roman[i + 1]];

        // Если текущий символ меньше следующего, это случай вычитания
        if (next && current < next) {
            result += next - current;
            i++; // Пропускаем следующий символ, так как он уже учтен
        } else {
            result += current;
        }
    }

    return result;
}
