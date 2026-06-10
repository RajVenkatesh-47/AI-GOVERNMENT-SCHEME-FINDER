import schemesData from '../data/schemes.json';

export const matchSchemes = (userProfile) => {
  const { age, gender, occupation, state, annualIncome, category } = userProfile;
  const userAge = parseInt(age, 10);
  const userIncome = parseInt(annualIncome, 10);
  const eligible = [];
  const almostEligible = [];

  schemesData.forEach(scheme => {
    const criteria = scheme.eligibilityCriteria;
    let isEligible = true;
    let almostReasons = 0;

    // Age Check
    if (userAge < criteria.ageMin || userAge > criteria.ageMax) {
      isEligible = false;
      if (Math.abs(userAge - criteria.ageMin) <= 2 || Math.abs(userAge - criteria.ageMax) <= 2) {
        almostReasons++;
      } else {
        return;
      }
    }

    // Income Check
    if (userIncome > criteria.incomeLimit) {
      isEligible = false;
      if (userIncome <= criteria.incomeLimit * 1.1) {
        almostReasons++;
      } else {
        return;
      }
    }

    // Gender Check
    if (!criteria.gender.includes(gender) && !criteria.gender.includes('All')) {
      return;
    }

    // Occupation Check
    if (!criteria.occupation.includes(occupation) && !criteria.occupation.includes('All')) {
      return;
    }

    // State Check
    if (!criteria.states.includes(state) && !criteria.states.includes('All')) {
      return;
    }

    // Category Check
    if (!criteria.categoryAllowed.includes(category) && !criteria.categoryAllowed.includes('All')) {
      return;
    }

    if (isEligible) {
      eligible.push(scheme);
    } else if (almostReasons > 0 && almostReasons <= 1) {
      almostEligible.push(scheme);
    }
  });

  return { eligible, almostEligible };
};
