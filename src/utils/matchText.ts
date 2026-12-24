export function isTextMatch(answer:string, texts:string[]): boolean {
    const normalizedAnswer = answer.trim().toLowerCase();

    for (const text of texts) {
        if(normalizedAnswer === text.trim().toLowerCase()){
            return true;
        }
    }
    return false;
}