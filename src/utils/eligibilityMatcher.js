import schemesData from '../data/schemes.json';

export const matchSchemes = (userProfile) => {
  const { age, gender, occupation, state, annualIncome, category } = userProfile;
  const userAge = parseInt(age, 10) || 0;
  const userIncome = parseInt(annualIncome, 10) || 0;
  const eligible = [];
  const almostEligible = [];

  schemesData.forEach(scheme => {
    const criteria = scheme.eligibilityCriteria;
    let isEligible = true;
    let almostReasons = 0;

    // Strict Gender Check — Disqualify completely if gender does not match
    if (gender && criteria.gender && !criteria.gender.includes(gender) && !criteria.gender.includes('All')) {
      return;
    }

    // Age Check
    if (userAge > 0 && (userAge < criteria.ageMin || userAge > criteria.ageMax)) {
      isEligible = false;
      if (Math.abs(userAge - criteria.ageMin) <= 3 || Math.abs(userAge - criteria.ageMax) <= 3) {
        almostReasons++;
      } else {
        return;
      }
    }

    // Income Check
    if (userIncome > 0 && userIncome > criteria.incomeLimit) {
      isEligible = false;
      if (userIncome <= criteria.incomeLimit * 1.2) {
        almostReasons++;
      } else {
        return;
      }
    }

    // Occupation Check
    if (occupation && criteria.occupation && !criteria.occupation.includes(occupation) && !criteria.occupation.includes('All')) {
      if (!['Education', 'Healthcare', 'Housing', 'Energy', 'Savings', 'Pension', 'Skill Development'].includes(scheme.category)) {
        isEligible = false;
        almostReasons++;
      }
    }

    // State Check
    if (state && criteria.states && !criteria.states.includes(state) && !criteria.states.includes('All')) {
      isEligible = false;
      almostReasons++;
    }

    // Category Check
    if (category && criteria.categoryAllowed && !criteria.categoryAllowed.includes(category) && !criteria.categoryAllowed.includes('All')) {
      isEligible = false;
      almostReasons++;
    }

    if (isEligible) {
      eligible.push(scheme);
    } else if (almostReasons > 0 && almostReasons <= 2) {
      almostEligible.push(scheme);
    }
  });

  return { eligible, almostEligible };
};
