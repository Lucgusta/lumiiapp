import goalService from '../goalService';

describe('goalService.validateGoalData', () => {
  const validGoal = {
    title: 'Meditar todos os dias',
    description: 'Praticar cinco minutos de meditacao',
    type: 'wellness',
    category: 'daily',
    targetValue: 7,
    priority: 'medium',
    targetDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  };

  it('accepts a valid goal payload', () => {
    expect(goalService.validateGoalData(validGoal)).toEqual({
      isValid: true,
      errors: [],
    });
  });

  it('reports invalid required fields', () => {
    const result = goalService.validateGoalData({
      ...validGoal,
      title: 'Ok',
      type: 'invalid',
      targetValue: 0,
      targetDate: new Date(Date.now() - 1000).toISOString(),
    });

    expect(result.isValid).toBe(false);
    expect(result.errors).toEqual(
      expect.arrayContaining([
        'Título deve ter pelo menos 3 caracteres',
        'Tipo de meta inválido',
        'Valor alvo deve ser maior que 0',
        'Data alvo deve ser no futuro',
      ])
    );
  });
});

