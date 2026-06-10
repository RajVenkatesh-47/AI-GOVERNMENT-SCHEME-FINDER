export const generateAIExplanation = async (profile, scheme) => {
  try {
    const response = await fetch("http://localhost:5000/api/explain-schemes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userProfile: profile,
        eligibleSchemes: [scheme],
        almostEligibleSchemes: [],
      }),
    });

    if (!response.ok) {
      throw new Error("Grok API request failed");
    }

    const data = await response.json();

    return data.explanation || "AI explanation unavailable.";
  } catch (error) {
    console.error("Grok Error:", error);

    return `
AI Smart Explanation:

This explanation is generated using the local scheme data because Grok API is currently unavailable.

Why this scheme may match:
- Your profile is checked against age, income, gender, occupation, state, and category rules.
- This scheme appears relevant based on the eligibility criteria in the database.

Key Benefit:
${scheme.benefits}

Required Documents:
${scheme.requiredDocuments?.join(", ")}

How to Apply:
${scheme.howToApply}

Note:
Please verify final eligibility on the official government website.
`;
  }
};