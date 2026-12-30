// Curso com ano de conclusão no futuro ainda está em andamento
export const formationYear = (year: number) => (year > new Date().getFullYear() ? `conclusão prevista para ${year}` : String(year))
