const SCORING_MAP = {
    'E': [1, 8, 15, 22, 29, 36, 43, 50, 57, 64],
    'S': [2, 3, 9, 10, 16, 17, 23, 24, 30, 31, 37, 38, 44, 45, 51, 52, 58, 59, 65],
    'T': [4, 5, 11, 12, 18, 19, 25, 26, 32, 33, 39, 40, 46, 47, 53, 54, 60, 61, 67, 68],
    'J': [6, 7, 13, 14, 20, 21, 27, 28, 34, 35, 41, 42, 48, 49, 55, 56, 62, 63, 69, 70]
};

export function calculateMbti(answers) {
    const scores = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };

    for (const questionId in answers) {
        const id = parseInt(questionId, 10);
        const choice = answers[id];

        if (SCORING_MAP.E.includes(id)) {
            if (choice === 'a') scores.E++; else scores.I++;
        } else if (SCORING_MAP.S.includes(id)) {
            if (choice === 'a') scores.S++; else scores.N++;
        } else if (SCORING_MAP.T.includes(id)) {
            if (choice === 'a') scores.T++; else scores.F++;
        } else if (SCORING_MAP.J.includes(id)) {
            if (choice === 'a') scores.J++; else scores.P++;
        }
    }

    const result = [
        scores.E > scores.I ? 'E' : 'I',
        scores.S > scores.N ? 'S' : 'N',
        scores.T > scores.F ? 'T' : 'F',
        scores.J > scores.P ? 'J' : 'P'
    ].join('');

    return result;
}
