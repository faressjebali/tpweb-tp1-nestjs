import { ValidationArguments } from 'class-validator';

/**
 * Messages d'erreur de validation centralisés.
 * Chaque message est une fonction qui reçoit le contexte de class-validator,
 * ce qui permet de les réutiliser sur n'importe quel champ / DTO.
 */
export const ErrorMessages = {
  required: ({ property }: ValidationArguments) =>
    `Le champ "${property}" est obligatoire.`,

  isString: ({ property }: ValidationArguments) =>
    `Le champ "${property}" doit être une chaîne de caractères.`,

  /**
   * Un seul message pour @MinLength et @MaxLength : il s'adapte au champ
   * et à la contrainte violée (trop court ou trop long).
   */
  length: ({ property, value, constraints }: ValidationArguments) => {
    const limit = constraints[0] as number;
    const tooShort = typeof value === 'string' && value.length < limit;
    return `Le champ "${property}" doit contenir au ${
      tooShort ? 'moins' : 'plus'
    } ${limit} caractères.`;
  },

  isEnum: ({ property, constraints }: ValidationArguments) =>
    `Le champ "${property}" doit être l'une des valeurs suivantes : ${(
      constraints[1] as string[]
    ).join(', ')}.`,

  isInt: ({ property }: ValidationArguments) =>
    `Le champ "${property}" doit être un entier.`,

  min: ({ property, constraints }: ValidationArguments) =>
    `Le champ "${property}" doit être supérieur ou égal à ${constraints[0]}.`,

  max: ({ property, constraints }: ValidationArguments) =>
    `Le champ "${property}" doit être inférieur ou égal à ${constraints[0]}.`,
};
