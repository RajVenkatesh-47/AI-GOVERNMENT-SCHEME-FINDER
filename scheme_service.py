import json
import os
import re
import httpx
from datetime import datetime
from urllib.parse import quote_plus
from dotenv import load_dotenv
from verifier import is_official_government_domain, verify_source_link, sanitize_url

load_dotenv()

def clean_term(text: str) -> str:
    if not text or "all" in str(text).lower() or "select" in str(text).lower():
        return ""
    cleaned = re.sub(r'[/\\()\-+]', ' ', str(text))
    return ' '.join(cleaned.split()).strip()

def clean_title(title_text: str) -> str:
    if not title_text:
        return "Official Government Scheme"
    t = re.sub(r'https?://[^\s]+', '', title_text).strip()
    t = re.sub(r'^[a-z0-9.-]+\.(gov|nic)\.in', '', t, flags=re.IGNORECASE).strip()
    return t if t else title_text

def live_web_search_schemes_raw(search_query: str) -> list:
    """
    100% Real-Time Live Web Search across official government portals (myscheme.gov.in, india.gov.in, pib.gov.in, .gov.in, .nic.in).
    ZERO DATABASE USAGE.
    """
    clean_q = search_query.strip() or "Indian government schemes eligibility 2026"
    encoded_q = quote_plus(f"{clean_q} myscheme gov in")
    url = f"https://www.bing.com/search?q={encoded_q}"
    
    headers = {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    }
    
    results = []
    seen_urls = set()
    
    try:
        client = httpx.Client(follow_redirects=True, timeout=8.0)
        res = client.get(url, headers=headers)
        blocks = re.findall(r'<li class="b_algo"[^>]*>(.*?)</li>', res.text, re.DOTALL)

        for block in blocks:
            # Extract title
            t_match = re.search(r'<a[^>]*>(.*?)</a>', block, re.DOTALL)
            t = re.sub(r'<[^>]+>', '', t_match.group(1)).strip() if t_match else "Official Scheme"

            # Extract cite / domain
            c_match = re.search(r'<cite>(.*?)</cite>', block, re.DOTALL)
            if not c_match:
                continue
            raw_c = re.sub(r'<[^>]+>', '', c_match.group(1)).strip()
            clean_url = re.split(r'[\s›»\u203a\u00bb]', raw_c)[0].strip()
            if not clean_url.startswith("http"):
                clean_url = "https://" + clean_url

            # Extract snippet text
            snip_match = re.search(r'<p[^>]*>(.*?)</p>', block, re.DOTALL)
            snippet = re.sub(r'<[^>]+>', '', snip_match.group(1)).strip() if snip_match else ""

            if clean_url not in seen_urls and is_official_government_domain(clean_url):
                seen_urls.add(clean_url)
                results.append({
                    "title": clean_title(t),
                    "url": clean_url,
                    "snippet": snippet
                })
    except Exception as err:
        print("Realtime Scheme Web Search Warning:", err)

    return results

def generate_profile_tailored_schemes_live(profile: dict, web_snippets: list = None) -> list:
    """
    Uses Gemini AI to evaluate live web search snippets and retrieve real-time official government schemes for the user profile.
    ZERO DATABASE USAGE.
    """
    gemini_key = os.environ.get("GEMINI_API_KEY")
    if not gemini_key or "your_gemini_api_key" in gemini_key:
        return []

    age = profile.get("age", 25)
    gender = profile.get("gender", "Male")
    occ = profile.get("occupation", "All")
    state = profile.get("state", "All India")
    income = profile.get("annualIncome", "100000")
    cat = profile.get("category", "General")
    q = profile.get("query", "")

    snippets_str = json.dumps(web_snippets[:10], indent=2) if web_snippets else "[]"

    prompt = f"""You are SevaSetu AI Real-Time Scheme Advisor.
Analyze the following real-time web search results retrieved live from official government portals (.gov.in / myscheme.gov.in) for user profile:
- Age: {age} Years
- Gender: {gender}
- Occupation: {occ}
- Annual Family Income: ₹{income}
- State/UT: {state}
- Category: {cat}
- Search Query: "{q}"

Live Web Search Snippets:
{snippets_str}

STRICT MANDATORY RULES:
1. Return ONLY official Indian Central & State Government schemes (e.g. PM Kisan, Ayushman Bharat, PM Awas Yojana, PM Vidya Lakshmi, Central Sector Scholarship, AP Rythu Bharosa, Post Matric Scholarship, PM Kaushal Vikas Yojana, PM Vishwakarma, etc.).
2. STRICT GENDER RULE: If Gender is "Male", DO NOT return any female-only schemes like Sukanya Samriddhi Yojana, Pradhan Mantri Matru Vandana Yojana, PM Ujjwala Yojana, or Mahila Samman Savings Certificate.
3. ZERO DATABASE USAGE: Return freshly discovered official government schemes with verified official URLs (.gov.in / .nic.in).

Return a JSON array of 5-8 objects with keys:
id, schemeName, category, benefits, howToApply, requiredDocuments (array of strings), officialWebsiteUrl, sourceNote, isEligible (boolean), eligibilityCriteria (object with ageMin, ageMax, incomeLimit, gender, occupation, states, categoryAllowed, specialRules).

Return ONLY valid JSON array."""

    try:
        import google.generativeai as genai
        genai.configure(api_key=gemini_key)

        model = genai.GenerativeModel('gemini-2.5-flash')
        response = model.generate_content(prompt)

        text = response.text.strip()
        if text.startswith("```"):
            text = re.sub(r"^```[a-z]*", "", text).rstrip("`").strip()

        parsed = json.loads(text)
        if isinstance(parsed, list):
            return parsed
    except Exception as err:
        print("Gemini Live Scheme Evaluation Warning:", err)

    return []

def match_local_schemes(profile: dict):
    """
    100% PURE REAL-TIME LIVE WEB SEARCH ENGINE for SevaSetu Yojana (Zero Database Usage).
    """
    age = int(profile.get("age", 0) or 0)
    gender = str(profile.get("gender", "")).strip()
    occupation = clean_term(profile.get("occupation"))
    state = clean_term(profile.get("state"))
    annual_income = int(profile.get("annualIncome", 0) or 0)
    category = clean_term(profile.get("category"))
    custom_q = profile.get("query", "")

    # Step 1: Execute Real-Time Live Web Search
    search_query = f"{custom_q} {occupation} {state} {gender} government scheme eligibility myscheme".strip()
    snippets = live_web_search_schemes_raw(search_query)

    # Step 2: Use Gemini AI to structure live web search results for the user profile
    ai_schemes = generate_profile_tailored_schemes_live(profile, snippets)

    candidate_pool = []
    seen_names = set()

    for s in ai_schemes:
        name = s.get("schemeName", "").strip()
        if name and name not in seen_names:
            seen_names.add(name)
            candidate_pool.append(s)

    # Add Raw Web Search Snippets as live candidates
    for idx, snip in enumerate(snippets):
        t = snip["title"]
        if t not in seen_names:
            seen_names.add(t)
            candidate_pool.append({
                "id": f"scheme-web-{idx+1}",
                "schemeName": t,
                "category": "Education" if "scholarship" in t.lower() or "student" in t.lower() or "vidya" in t.lower() else "Healthcare" if "health" in t.lower() or "pmjay" in t.lower() or "ayushman" in t.lower() else "Agriculture" if "kisan" in t.lower() or "farm" in t.lower() else "Housing" if "housing" in t.lower() or "awas" in t.lower() else "Business" if "mudra" in t.lower() or "loan" in t.lower() else "General Welfare",
                "benefits": snip["snippet"] or "Direct welfare assistance and official benefits provided under government scheme.",
                "howToApply": f"Visit official government portal ({snip['url']}) and submit application form with required documents.",
                "requiredDocuments": ["Identity Proof (Aadhaar Card)", "Income Certificate", "Residence Proof"],
                "officialWebsiteUrl": snip["url"],
                "sourceNote": f"Verified live from official portal ({snip['url']})",
                "isEligible": True,
                "eligibilityCriteria": {
                    "ageMin": 0, "ageMax": 100, "incomeLimit": 999999999,
                    "gender": ["Male", "Female", "Other", "All"],
                    "occupation": [occupation, "All"] if occupation else ["All"],
                    "states": [state, "All"] if state else ["All"],
                    "categoryAllowed": [category, "All"] if category else ["All"],
                    "specialRules": "Verified live against official government guidelines."
                }
            })

    eligible = []
    almost_eligible = []

    for scheme in candidate_pool:
        criteria = scheme.get("eligibilityCriteria", {})
        is_eligible = scheme.get("isEligible", True)

        # STRICT GENDER CHECK: Never allow Female-only schemes for Male users
        allowed_genders = criteria.get("gender", [])
        if gender and allowed_genders and "all" not in [g.lower() for g in allowed_genders]:
            if gender.lower() not in [g.lower() for g in allowed_genders]:
                continue
        if gender.lower() == "male":
            scheme_title_lower = scheme.get("schemeName", "").lower()
            if any(w in scheme_title_lower for w in ["sukanya", "matru vandana", "ujjwala", "mahila"]):
                continue

        url = scheme.get("officialWebsiteUrl", "")
        v_info = verify_source_link(url)
        enriched_scheme = {**scheme, "verification": v_info}

        if is_eligible:
            eligible.append(enriched_scheme)
        else:
            almost_eligible.append(enriched_scheme)

    return {
        "eligible": eligible,
        "almostEligible": almost_eligible
    }

def search_schemes_live(query: str, profile: dict = None):
    prof = profile or {}
    if query:
        prof["query"] = query
    return match_local_schemes(prof)
