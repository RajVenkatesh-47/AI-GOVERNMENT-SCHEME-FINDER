import streamlit as st
import json
import time
import os

# ─────────────────────────────────────────────────────────
# CONFIG
# ─────────────────────────────────────────────────────────
st.set_page_config(
    page_title="AI Government Scheme Finder",
    page_icon="🏛️",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# ─────────────────────────────────────────────────────────
# LOAD SCHEMES DATA
# ─────────────────────────────────────────────────────────
@st.cache_data
def load_schemes():
    path = os.path.join(os.path.dirname(__file__), "schemes.json")
    with open(path, "r", encoding="utf-8") as f:
        return json.load(f)

SCHEMES = load_schemes()

# ─────────────────────────────────────────────────────────
# STATES LIST
# ─────────────────────────────────────────────────────────
INDIAN_STATES = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar",
    "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana",
    "Himachal Pradesh", "Jammu and Kashmir", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra",
    "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha",
    "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana",
    "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
]

OCCUPATIONS = [
    "Farmer", "Student", "Salaried", "Self-employed",
    "Unemployed", "Small Business Owner", "Senior Citizen",
]

CATEGORY_ICONS = {
    "Agriculture": "🌾",
    "Housing": "🏠",
    "Business": "💼",
    "Savings": "🏦",
    "Pension": "🏦",
    "Education": "🎓",
    "Energy": "🔥",
    "Healthcare": "🏥",
    "Skill Development": "🛠️",
}

# ─────────────────────────────────────────────────────────
# ELIGIBILITY MATCHER  (unchanged logic)
# ─────────────────────────────────────────────────────────
def match_schemes(age, gender, occupation, state, annual_income, category):
    eligible = []
    almost_eligible = []

    for scheme in SCHEMES:
        criteria = scheme["eligibilityCriteria"]
        is_eligible = True
        almost_reasons = 0

        # Age
        if age < criteria["ageMin"] or age > criteria["ageMax"]:
            is_eligible = False
            if abs(age - criteria["ageMin"]) <= 2 or abs(age - criteria["ageMax"]) <= 2:
                almost_reasons += 1
            else:
                continue

        # Income
        if annual_income > criteria["incomeLimit"]:
            is_eligible = False
            if annual_income <= criteria["incomeLimit"] * 1.1:
                almost_reasons += 1
            else:
                continue

        # Gender
        if gender not in criteria["gender"] and "All" not in criteria["gender"]:
            continue

        # Occupation
        if occupation not in criteria["occupation"] and "All" not in criteria["occupation"]:
            continue

        # State
        if state not in criteria["states"] and "All" not in criteria["states"]:
            continue

        # Category
        if category not in criteria["categoryAllowed"] and "All" not in criteria["categoryAllowed"]:
            continue

        if is_eligible:
            eligible.append(scheme)
        elif 0 < almost_reasons <= 1:
            almost_eligible.append(scheme)

    return eligible, almost_eligible


# ─────────────────────────────────────────────────────────
# MEGA CSS — pixel-perfect reference match
# ─────────────────────────────────────────────────────────
def inject_css():
    st.markdown("""
    <style>
    /* ===== Import Google Font ===== */
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

    /* ===== Hide Streamlit chrome ===== */
    #MainMenu {visibility: hidden;}
    header {visibility: hidden;}
    footer {visibility: hidden;}
    .stDeployButton {display: none !important;}
    div[data-testid="stToolbar"] {display: none !important;}
    div[data-testid="stDecoration"] {display: none !important;}
    .stAppViewBlockContainer {padding-top: 0 !important;}

    /* ===== Global ===== */
    html, body, [data-testid="stAppViewContainer"] {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif !important;
    }
    [data-testid="stAppViewContainer"] {
        background: linear-gradient(180deg, #EBF4FF 0%, #DBEAFE 40%, #F0F8FF 100%) !important;
    }
    [data-testid="stSidebar"] {display: none !important;}
    .block-container {
        max-width: 960px !important;
        padding: 0 1rem 3rem 1rem !important;
        margin: 0 auto !important;
    }

    /* ===== EMBLEM ===== */
    .emblem-container {
        text-align: center;
        padding-top: 30px;
        margin-bottom: 4px;
    }
    .emblem-svg {
        width: 72px;
        height: 90px;
        margin: 0 auto;
        display: block;
    }

    /* ===== LANDING PAGE ===== */
    .landing-wrapper {
        text-align: center;
        position: relative;
        padding-bottom: 40px;
    }
    .landing-title {
        font-size: 48px;
        font-weight: 800;
        color: #1a237e;
        line-height: 1.15;
        margin: 10px 0 8px 0;
        letter-spacing: -1px;
    }
    .landing-subtitle {
        font-size: 18px;
        font-weight: 500;
        color: #4a5568;
        line-height: 1.6;
        margin-bottom: 8px;
    }
    .tricolor-line {
        display: flex;
        justify-content: center;
        gap: 0;
        margin: 0 auto 32px auto;
        width: 120px;
    }
    .tricolor-line .saffron { width: 40px; height: 3px; background: #FF9933; border-radius: 2px 0 0 2px; }
    .tricolor-line .white   { width: 40px; height: 3px; background: #CBD5E1; }
    .tricolor-line .green   { width: 40px; height: 3px; background: #138808; border-radius: 0 2px 2px 0; }

    /* Get Started button */
    .cta-btn {
        display: inline-block;
        background: linear-gradient(135deg, #1e40af, #1a237e);
        color: #fff !important;
        font-size: 18px;
        font-weight: 700;
        padding: 16px 48px;
        border-radius: 50px;
        border: none;
        cursor: pointer;
        text-decoration: none;
        box-shadow: 0 6px 24px rgba(30, 64, 175, 0.35);
        transition: all 0.3s;
        letter-spacing: 0.3px;
    }
    .cta-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 32px rgba(30, 64, 175, 0.45);
    }

    /* Feature cards */
    .features-row {
        display: flex;
        justify-content: center;
        gap: 28px;
        flex-wrap: wrap;
        margin-top: 56px;
    }
    .feature-card {
        text-align: center;
        width: 160px;
    }
    .feature-icon-circle {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 2px 12px rgba(0,0,0,0.08);
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 12px auto;
        font-size: 26px;
        color: #1e40af;
    }
    .feature-label {
        font-size: 13px;
        font-weight: 600;
        color: #374151;
        line-height: 1.4;
    }

    /* ===== TRICOLOR WAVE (bottom) ===== */
    .wave-container {
        position: fixed;
        bottom: 0; left: 0; right: 0;
        height: 100px;
        z-index: 0;
        pointer-events: none;
        overflow: hidden;
    }
    .wave-svg {
        width: 100%;
        height: 100%;
    }

    /* ===== FORM PAGE ===== */
    .form-heading {
        text-align: center;
        font-size: 32px;
        font-weight: 700;
        color: #1a237e;
        margin-top: 10px;
        margin-bottom: 6px;
    }
    .form-underline {
        width: 56px;
        height: 4px;
        background: #1a237e;
        border-radius: 3px;
        margin: 0 auto 28px auto;
    }
    .form-card {
        background: rgba(255,255,255,0.92);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255,255,255,0.6);
        border-radius: 20px;
        padding: 36px 40px 28px 40px;
        box-shadow: 0 8px 40px rgba(0,0,0,0.06);
        margin-bottom: 24px;
    }
    .privacy-card {
        background: #EFF6FF;
        border: 1px solid #BFDBFE;
        border-radius: 12px;
        padding: 16px 18px;
        display: flex;
        align-items: flex-start;
        gap: 10px;
        margin-top: 4px;
    }
    .privacy-card .icon {
        font-size: 20px;
        color: #2563EB;
        flex-shrink: 0;
        margin-top: 1px;
    }
    .privacy-card .text {
        font-size: 13px;
        color: #4B5563;
        line-height: 1.5;
    }

    /* Find My Schemes button */
    .find-btn {
        display: block;
        width: 100%;
        background: #1e3a8a;
        color: #fff !important;
        font-size: 17px;
        font-weight: 700;
        padding: 16px 0;
        border-radius: 14px;
        border: none;
        cursor: pointer;
        text-align: center;
        box-shadow: 0 4px 16px rgba(30,58,138,0.25);
        transition: all 0.2s;
        margin-top: 8px;
    }
    .find-btn:hover {
        background: #172a6e;
    }

    /* Streamlit input overrides */
    div[data-baseweb="input"] input,
    div[data-baseweb="select"] > div {
        border-radius: 10px !important;
        border: 1px solid #D1D5DB !important;
        font-family: 'Inter', sans-serif !important;
        font-size: 14px !important;
    }
    label[data-testid="stWidgetLabel"] p {
        font-weight: 600 !important;
        color: #374151 !important;
        font-size: 14px !important;
    }

    /* ===== PROCESSING PAGE ===== */
    .proc-heading {
        text-align: center;
        font-size: 28px;
        font-weight: 700;
        color: #1f2937;
        margin: 10px 0 4px 0;
    }
    .proc-sub {
        text-align: center;
        font-size: 15px;
        color: #6b7280;
        margin-bottom: 32px;
    }
    .progress-ring-container {
        display: flex;
        justify-content: center;
        margin-bottom: 36px;
    }
    .progress-ring-wrap {
        position: relative;
        width: 140px;
        height: 140px;
    }
    .progress-ring-wrap .pct-text {
        position: absolute;
        top: 50%; left: 50%;
        transform: translate(-50%, -50%);
        font-size: 32px;
        font-weight: 800;
        color: #1a237e;
    }
    .checklist-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 0;
        font-size: 15px;
        font-weight: 500;
    }
    .checklist-item.done { color: #1f2937; }
    .checklist-item.active { color: #4B5563; }
    .checklist-item.pending { color: #9CA3AF; }
    .check-icon { font-size: 20px; }
    .security-footer {
        text-align: center;
        background: rgba(255,255,255,0.8);
        backdrop-filter: blur(8px);
        border: 1px solid #E5E7EB;
        border-radius: 50px;
        padding: 12px 28px;
        margin: 40px auto 0 auto;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        font-weight: 500;
        color: #374151;
    }

    /* Floating decoration icons */
    .float-icons {
        position: relative;
    }
    .float-icon {
        position: absolute;
        width: 48px; height: 48px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 4px 16px rgba(0,0,0,0.08);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 22px;
        animation: floatAnim 3s ease-in-out infinite;
    }
    .float-icon.fi-1 { left: -60px; top: 80px; animation-delay: 0s; }
    .float-icon.fi-2 { right: -60px; top: 160px; animation-delay: 1s; }
    .float-icon.fi-3 { left: -40px; top: 320px; animation-delay: 0.5s; }
    @keyframes floatAnim {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-10px); }
    }

    /* ===== RESULTS PAGE ===== */
    .results-header {
        background: #fff;
        border-bottom: 1px solid #E5E7EB;
        padding: 16px 24px;
        display: flex;
        align-items: center;
        gap: 16px;
        border-radius: 12px;
        box-shadow: 0 1px 4px rgba(0,0,0,0.04);
        margin-bottom: 18px;
    }
    .results-header .title {
        font-size: 20px;
        font-weight: 800;
        color: #1a237e;
    }
    .results-header .subtitle {
        font-size: 13px;
        color: #6b7280;
    }
    .success-alert {
        background: #F0FDF4;
        border: 1px solid #BBF7D0;
        border-radius: 10px;
        padding: 14px 18px;
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 18px;
    }
    .success-alert .icon { font-size: 18px; }
    .success-alert .text { font-size: 14px; font-weight: 500; color: #166534; }

    /* Profile card */
    .profile-card {
        background: #fff;
        border-radius: 16px;
        border: 1px solid #E5E7EB;
        padding: 24px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.04);
    }
    .profile-card .card-title {
        display: flex;
        align-items: center;
        gap: 10px;
        font-size: 16px;
        font-weight: 700;
        color: #1f2937;
        padding-bottom: 14px;
        border-bottom: 1px solid #F3F4F6;
        margin-bottom: 14px;
    }
    .profile-row {
        display: flex;
        justify-content: space-between;
        padding: 9px 0;
        border-bottom: 1px solid #F9FAFB;
        font-size: 14px;
    }
    .profile-row .label { color: #6B7280; font-weight: 500; }
    .profile-row .value { color: #1F2937; font-weight: 600; text-align: right; }

    /* Tab buttons */
    .tab-row {
        display: flex;
        gap: 0;
        border-bottom: 2px solid #E5E7EB;
        margin-bottom: 18px;
    }
    .tab-btn {
        padding: 12px 24px;
        font-size: 14px;
        font-weight: 600;
        border: none;
        background: none;
        cursor: pointer;
        border-bottom: 3px solid transparent;
        margin-bottom: -2px;
        transition: all 0.2s;
        color: #6B7280;
    }
    .tab-btn.active-eligible {
        color: #1e40af;
        background: #EFF6FF;
        border-bottom-color: #1e40af;
        border-radius: 8px 8px 0 0;
    }
    .tab-btn.active-almost {
        color: #c2410c;
        background: #FFF7ED;
        border-bottom-color: #ea580c;
        border-radius: 8px 8px 0 0;
    }

    /* Scheme card */
    .scheme-card {
        background: #fff;
        border-radius: 14px;
        border: 1px solid #E5E7EB;
        padding: 22px 24px;
        display: flex;
        align-items: flex-start;
        gap: 20px;
        margin-bottom: 14px;
        box-shadow: 0 1px 6px rgba(0,0,0,0.04);
        transition: box-shadow 0.2s;
    }
    .scheme-card:hover {
        box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    }
    .scheme-icon-circle {
        width: 56px; height: 56px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 26px;
        flex-shrink: 0;
    }
    .scheme-icon-circle.eligible-icon { background: #F0FDF4; }
    .scheme-icon-circle.almost-icon   { background: #FFF7ED; }
    .scheme-info { flex: 1; min-width: 0; }
    .scheme-name-row {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-wrap: wrap;
        margin-bottom: 6px;
    }
    .scheme-name {
        font-size: 16px;
        font-weight: 700;
        color: #1e3a8a;
    }
    .badge {
        display: inline-block;
        padding: 2px 10px;
        border-radius: 50px;
        font-size: 11px;
        font-weight: 700;
    }
    .badge.eligible {
        background: #DCFCE7;
        color: #166534;
        border: 1px solid #BBF7D0;
    }
    .badge.almost {
        background: #FFEDD5;
        color: #9A3412;
        border: 1px solid #FED7AA;
    }
    .scheme-benefit {
        font-size: 13.5px;
        color: #4B5563;
        line-height: 1.5;
        margin-bottom: 6px;
    }
    .read-more-link {
        font-size: 13px;
        font-weight: 600;
        color: #2563EB;
        cursor: pointer;
        text-decoration: none;
    }
    .read-more-link:hover { text-decoration: underline; }
    .scheme-actions {
        display: flex;
        flex-direction: column;
        gap: 8px;
        flex-shrink: 0;
        align-items: flex-end;
    }
    .view-details-btn {
        padding: 8px 20px;
        font-size: 13px;
        font-weight: 600;
        border-radius: 8px;
        border: 1.5px solid #2563EB;
        color: #2563EB;
        background: #fff;
        cursor: pointer;
        transition: all 0.2s;
        white-space: nowrap;
    }
    .view-details-btn:hover {
        background: #EFF6FF;
    }
    .official-link {
        font-size: 12px;
        font-weight: 500;
        color: #6B7280;
        text-decoration: none;
        display: flex;
        align-items: center;
        gap: 4px;
        white-space: nowrap;
    }
    .official-link:hover { color: #2563EB; }

    /* Warning box */
    .warning-box {
        background: #FFFBEB;
        border: 1px solid #FDE68A;
        border-radius: 10px;
        padding: 14px 18px;
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 18px;
        margin-bottom: 14px;
    }
    .warning-box .icon { font-size: 18px; }
    .warning-box .text { font-size: 13px; font-weight: 500; color: #92400E; }

    /* Almost Eligible info card */
    .almost-info-card {
        background: #EFF6FF;
        border: 1px solid #BFDBFE;
        border-radius: 12px;
        padding: 18px 22px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 14px;
    }
    .almost-info-card .left {
        display: flex;
        align-items: center;
        gap: 12px;
    }
    .almost-info-card .info-icon { font-size: 24px; color: #2563EB; }
    .almost-info-card .info-title { font-size: 14px; font-weight: 700; color: #1e3a8a; }
    .almost-info-card .info-sub { font-size: 12px; color: #3B82F6; margin-top: 2px; }
    .explore-btn {
        padding: 8px 18px;
        font-size: 13px;
        font-weight: 600;
        border-radius: 8px;
        border: 1px solid #D1D5DB;
        background: #fff;
        color: #374151;
        cursor: pointer;
        white-space: nowrap;
    }
    .explore-btn:hover { background: #F3F4F6; }

    /* Streamlit button overrides */
    div.stButton > button {
        font-family: 'Inter', sans-serif !important;
    }

    /* Details expander */
    .details-expander {
        background: #F8FAFC;
        border: 1px solid #E2E8F0;
        border-radius: 12px;
        padding: 20px;
        margin-top: 10px;
        margin-bottom: 10px;
    }
    .details-expander h4 {
        font-size: 14px;
        font-weight: 700;
        color: #1E3A8A;
        margin-bottom: 8px;
    }
    .details-expander p, .details-expander li {
        font-size: 13px;
        color: #4B5563;
        line-height: 1.6;
    }

    /* ===== RESPONSIVE ===== */
    @media (max-width: 768px) {
        .landing-title { font-size: 32px; }
        .features-row { gap: 16px; }
        .feature-card { width: 120px; }
        .scheme-card { flex-direction: column; }
        .scheme-actions { flex-direction: row; align-items: center; }
    }
    </style>
    """, unsafe_allow_html=True)


# ─────────────────────────────────────────────────────────
# EMBLEM SVG (Ashoka-style)
# ─────────────────────────────────────────────────────────
EMBLEM_SVG = """
<svg class="emblem-svg" viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg">
  <!-- Lion capital simplified -->
  <g fill="#374151" stroke="#374151" stroke-width="0.5">
    <!-- Top crown / capital -->
    <ellipse cx="50" cy="22" rx="18" ry="10" fill="none" stroke-width="2.5"/>
    <line x1="50" y1="12" x2="50" y2="6" stroke-width="2"/>
    <circle cx="50" cy="5" r="3" fill="#374151"/>
    <!-- Pillar body -->
    <rect x="38" y="32" width="24" height="36" rx="3" fill="none" stroke-width="2.5"/>
    <!-- Ashoka Chakra -->
    <circle cx="50" cy="50" r="10" fill="none" stroke-width="1.8"/>
    <circle cx="50" cy="50" r="1.5"/>
    <!-- Spokes -->
    <line x1="50" y1="40" x2="50" y2="60" stroke-width="0.8"/>
    <line x1="40" y1="50" x2="60" y2="50" stroke-width="0.8"/>
    <line x1="43" y1="43" x2="57" y2="57" stroke-width="0.8"/>
    <line x1="57" y1="43" x2="43" y2="57" stroke-width="0.8"/>
    <!-- Base -->
    <rect x="28" y="68" width="44" height="6" rx="2" fill="#374151"/>
    <rect x="32" y="74" width="36" height="4" rx="1.5" fill="#374151"/>
    <!-- Lion figures hint -->
    <path d="M35 32 Q40 22 50 18 Q60 22 65 32" fill="none" stroke-width="1.5"/>
    <circle cx="42" cy="26" r="2.5" fill="#374151"/>
    <circle cx="58" cy="26" r="2.5" fill="#374151"/>
  </g>
  <!-- Satyamev Jayate -->
  <text x="50" y="95" font-size="8" text-anchor="middle" fill="#374151"
        font-family="serif" font-weight="bold">सत्यमेव जयते</text>
</svg>
"""


# ─────────────────────────────────────────────────────────
# TRICOLOR WAVE SVG (bottom)
# ─────────────────────────────────────────────────────────
WAVE_HTML = """
<div class="wave-container">
<svg class="wave-svg" viewBox="0 0 1440 100" preserveAspectRatio="none">
  <path d="M0,60 C360,100 720,20 1080,60 C1260,80 1380,70 1440,60 L1440,100 L0,100 Z"
        fill="#FF993344"/>
  <path d="M0,72 C300,92 600,52 900,72 C1100,85 1300,65 1440,72 L1440,100 L0,100 Z"
        fill="#FFFFFF99"/>
  <path d="M0,82 C240,100 480,70 720,85 C960,100 1200,75 1440,85 L1440,100 L0,100 Z"
        fill="#13880844"/>
</svg>
</div>
"""


# ─────────────────────────────────────────────────────────
# SVG PROGRESS RING
# ─────────────────────────────────────────────────────────
def progress_ring_html(pct):
    circumference = 2 * 3.14159 * 56
    offset = circumference - (circumference * pct / 100)
    return f"""
    <div class="progress-ring-container">
      <div class="progress-ring-wrap">
        <svg width="140" height="140" viewBox="0 0 140 140">
          <circle cx="70" cy="70" r="56" fill="none" stroke="#E2E8F0" stroke-width="12"/>
          <circle cx="70" cy="70" r="56" fill="none" stroke="#1a237e" stroke-width="12"
                  stroke-dasharray="{circumference}" stroke-dashoffset="{offset}"
                  stroke-linecap="round"
                  transform="rotate(-90 70 70)"
                  style="transition: stroke-dashoffset 0.3s ease;"/>
        </svg>
        <div class="pct-text">{pct}%</div>
      </div>
    </div>
    """


# ─────────────────────────────────────────────────────────
# SESSION STATE INIT
# ─────────────────────────────────────────────────────────
if "page" not in st.session_state:
    st.session_state.page = "landing"
if "profile" not in st.session_state:
    st.session_state.profile = {}
if "results" not in st.session_state:
    st.session_state.results = {"eligible": [], "almost": []}
if "result_tab" not in st.session_state:
    st.session_state.result_tab = "eligible"
if "expanded_scheme" not in st.session_state:
    st.session_state.expanded_scheme = None


# ─────────────────────────────────────────────────────────
# PAGE 1 — LANDING
# ─────────────────────────────────────────────────────────
def render_landing():
    st.markdown('<div class="emblem-container">' + EMBLEM_SVG + '</div>', unsafe_allow_html=True)

    st.markdown("""
    <div class="landing-wrapper">
        <div class="landing-title">AI Government<br>Scheme Finder</div>
        <div class="landing-subtitle">Find Government Schemes<br>You Are Eligible For</div>
        <div class="tricolor-line">
            <div class="saffron"></div><div class="white"></div><div class="green"></div>
        </div>
    </div>
    """, unsafe_allow_html=True)

    # Button (needs to be Streamlit native for interactivity)
    col1, col2, col3 = st.columns([1, 1, 1])
    with col2:
        if st.button("**Get Started →**", key="get_started", use_container_width=True, type="primary"):
            st.session_state.page = "form"
            st.rerun()

    # Feature icons
    st.markdown("""
    <div class="features-row">
        <div class="feature-card">
            <div class="feature-icon-circle">🛡️</div>
            <div class="feature-label">100+<br>Government<br>Schemes</div>
        </div>
        <div class="feature-card">
            <div class="feature-icon-circle">📄</div>
            <div class="feature-label">Official<br>Information</div>
        </div>
        <div class="feature-card">
            <div class="feature-icon-circle">🤖</div>
            <div class="feature-label">AI Powered<br>Eligibility Check</div>
        </div>
        <div class="feature-card">
            <div class="feature-icon-circle">🔒</div>
            <div class="feature-label">Secure &<br>Privacy First</div>
        </div>
    </div>
    """, unsafe_allow_html=True)

    st.markdown(WAVE_HTML, unsafe_allow_html=True)


# ─────────────────────────────────────────────────────────
# PAGE 2 — FORM
# ─────────────────────────────────────────────────────────
def render_form():
    st.markdown('<div class="emblem-container">' + EMBLEM_SVG + '</div>', unsafe_allow_html=True)
    st.markdown('<div class="form-heading">Tell us about yourself</div>', unsafe_allow_html=True)
    st.markdown('<div class="form-underline"></div>', unsafe_allow_html=True)

    st.markdown('<div class="form-card">', unsafe_allow_html=True)

    # Full Name (full width)
    full_name = st.text_input("👤 Full Name", placeholder="Enter your full name", key="full_name_input")

    # Row 1: Age | Gender
    c1, c2 = st.columns(2)
    with c1:
        age = st.number_input("📅 Age", min_value=0, max_value=120, step=1, value=None, placeholder="Enter your age", key="age_input")
    with c2:
        gender = st.selectbox("👤 Gender", [""] + ["Male", "Female", "Other"], key="gender_input", format_func=lambda x: "Select Gender" if x == "" else x)

    # Row 2: Occupation | State
    c3, c4 = st.columns(2)
    with c3:
        occupation = st.selectbox("💼 Occupation", [""] + OCCUPATIONS, key="occ_input", format_func=lambda x: "Select Occupation" if x == "" else x)
    with c4:
        state = st.selectbox("📍 State", [""] + INDIAN_STATES, key="state_input", format_func=lambda x: "Select State" if x == "" else x)

    # Row 3: Income | Privacy note
    c5, c6 = st.columns(2)
    with c5:
        income = st.number_input("💰 Annual Family Income (₹)", min_value=0, step=10000, value=None, placeholder="Enter annual income", key="income_input")
    with c6:
        st.markdown("""
        <div class="privacy-card" style="margin-top: 28px;">
            <div class="icon">🛡️</div>
            <div class="text">All information is safe and used only to match schemes relevant to you.</div>
        </div>
        """, unsafe_allow_html=True)

    # Row 4: Category
    category = st.selectbox("🏷️ Category", [""] + ["General", "OBC", "SC", "ST"], key="cat_input", format_func=lambda x: "Select Category" if x == "" else x)

    st.markdown('</div>', unsafe_allow_html=True)

    # Validation + Submit
    if st.button("🔍 **Find My Schemes**", key="find_schemes", use_container_width=True, type="primary"):
        errors = []
        if not full_name or not full_name.strip():
            errors.append("Full Name is required.")
        if age is None or age <= 0:
            errors.append("Please enter a valid age.")
        if not gender:
            errors.append("Please select a gender.")
        if not occupation:
            errors.append("Please select an occupation.")
        if not state:
            errors.append("Please select a state.")
        if income is None:
            errors.append("Please enter your annual income.")
        if not category:
            errors.append("Please select a category.")

        if errors:
            for e in errors:
                st.error(e)
        else:
            st.session_state.profile = {
                "full_name": full_name.strip(),
                "age": int(age),
                "gender": gender,
                "occupation": occupation,
                "state": state,
                "annualIncome": int(income),
                "category": category,
            }
            eligible, almost = match_schemes(
                int(age), gender, occupation, state, int(income), category
            )
            st.session_state.results = {"eligible": eligible, "almost": almost}
            st.session_state.page = "processing"
            st.rerun()

    st.markdown(WAVE_HTML, unsafe_allow_html=True)


# ─────────────────────────────────────────────────────────
# PAGE 3 — PROCESSING
# ─────────────────────────────────────────────────────────
def render_processing():
    user_name = st.session_state.profile.get("full_name", "you")

    st.markdown('<div class="emblem-container">' + EMBLEM_SVG + '</div>', unsafe_allow_html=True)
    st.markdown(f'<div class="proc-heading">Analyzing profile for {user_name}...</div>', unsafe_allow_html=True)
    st.markdown('<div class="proc-sub">This may take a few seconds</div>', unsafe_allow_html=True)

    # Progress ring placeholder
    ring_ph = st.empty()
    # Checklist placeholder
    check_ph = st.empty()

    steps = [
        "Checking Age Eligibility",
        "Checking Income Criteria",
        "Checking Occupation Match",
        "Matching 100+ Government Schemes",
        "Finalizing Results",
    ]

    # Animate over 3 seconds (60 ticks × 50ms = 3s)
    for tick in range(61):
        pct = int(tick / 60 * 100)
        ring_ph.markdown(progress_ring_html(pct), unsafe_allow_html=True)

        active_step = min(tick // 12, 4)  # 5 steps
        checklist_html = '<div style="max-width:380px; margin: 0 auto;">'
        for i, s in enumerate(steps):
            if i < active_step:
                checklist_html += f'<div class="checklist-item done"><span class="check-icon">✅</span> {s}</div>'
            elif i == active_step:
                checklist_html += f'<div class="checklist-item active"><span class="check-icon">🔵</span> {s}</div>'
            else:
                checklist_html += f'<div class="checklist-item pending"><span class="check-icon">⚪</span> {s}</div>'
        checklist_html += '</div>'
        check_ph.markdown(checklist_html, unsafe_allow_html=True)
        time.sleep(0.05)

    # Floating icons (decorative)
    st.markdown("""
    <div style="text-align:center; margin-top: 20px;">
        <div class="security-footer">
            🔒&nbsp; Your data is secure and not stored anywhere.
        </div>
    </div>
    """, unsafe_allow_html=True)

    st.markdown(WAVE_HTML, unsafe_allow_html=True)

    time.sleep(0.5)
    st.session_state.page = "results"
    st.rerun()


# ─────────────────────────────────────────────────────────
# PAGE 4 — RESULTS
# ─────────────────────────────────────────────────────────
def render_results():
    profile = st.session_state.profile
    eligible = st.session_state.results["eligible"]
    almost = st.session_state.results["almost"]
    total = len(eligible) + len(almost)
    user_name = profile.get("full_name", "User")

    # Header bar
    st.markdown(f"""
    <div class="results-header">
        {EMBLEM_SVG.replace('class="emblem-svg"', 'class="emblem-svg" style="width:42px;height:52px;"')}
        <div>
            <div class="title">AI Government Scheme Finder</div>
            <div class="subtitle">We found {total} schemes you may be eligible for</div>
        </div>
    </div>
    """, unsafe_allow_html=True)

    # Success alert
    st.markdown(f"""
    <div class="success-alert">
        <span class="icon">✅</span>
        <span class="text">Hello {user_name}, based on your profile, we found schemes you may be eligible for.</span>
    </div>
    """, unsafe_allow_html=True)

    # Layout: sidebar + main
    left_col, right_col = st.columns([1, 3], gap="medium")

    with left_col:
        income_display = f"₹{profile['annualIncome']:,}"
        st.markdown(f"""
        <div class="profile-card">
            <div class="card-title">👤 Your Profile</div>
            <div class="profile-row"><span class="label">Full Name</span><span class="value">{profile['full_name']}</span></div>
            <div class="profile-row"><span class="label">Age</span><span class="value">{profile['age']}</span></div>
            <div class="profile-row"><span class="label">Gender</span><span class="value">{profile['gender']}</span></div>
            <div class="profile-row"><span class="label">Occupation</span><span class="value">{profile['occupation']}</span></div>
            <div class="profile-row"><span class="label">Annual Income</span><span class="value">{income_display}</span></div>
            <div class="profile-row"><span class="label">State</span><span class="value">{profile['state']}</span></div>
            <div class="profile-row" style="border-bottom:none;"><span class="label">Category</span><span class="value">{profile['category']}</span></div>
        </div>
        """, unsafe_allow_html=True)

        # Warning box
        st.markdown("""
        <div class="warning-box" style="margin-top:16px;">
            <span class="icon">⚠️</span>
            <span class="text">Please verify eligibility on the official website before applying.</span>
        </div>
        """, unsafe_allow_html=True)

    with right_col:
        # Tabs
        tab1, tab2 = st.tabs([f"✅ Eligible Schemes ({len(eligible)})", f"🟠 Almost Eligible ({len(almost)})"])

        with tab1:
            if not eligible:
                st.info("No eligible schemes found for this profile.")
            for scheme in eligible:
                icon = CATEGORY_ICONS.get(scheme["category"], "📋")
                st.markdown(f"""
                <div class="scheme-card">
                    <div class="scheme-icon-circle eligible-icon">{icon}</div>
                    <div class="scheme-info">
                        <div class="scheme-name-row">
                            <span class="scheme-name">{scheme['schemeName']}</span>
                            <span class="badge eligible">Eligible</span>
                        </div>
                        <div class="scheme-benefit">{scheme['benefits']}</div>
                    </div>
                    <div class="scheme-actions">
                        <a class="official-link" href="{scheme['officialWebsiteUrl']}" target="_blank">
                            Official Website ↗
                        </a>
                    </div>
                </div>
                """, unsafe_allow_html=True)

                # Interactive details via expander
                with st.expander(f"📖 View Details — {scheme['schemeName']}", expanded=False):
                    st.markdown(f"""
                    <div class="details-expander">
                        <h4>📋 How to Apply</h4>
                        <p>{scheme['howToApply']}</p>
                        <h4 style="margin-top:14px;">📎 Required Documents</h4>
                        <ul>{''.join(f'<li>{d}</li>' for d in scheme['requiredDocuments'])}</ul>
                        <h4 style="margin-top:14px;">📝 Special Rules</h4>
                        <p>{scheme['eligibilityCriteria']['specialRules']}</p>
                        <h4 style="margin-top:14px;">ℹ️ Source Note</h4>
                        <p>{scheme['sourceNote']}</p>
                    </div>
                    """, unsafe_allow_html=True)

            # Bottom info card for almost eligible
            if almost:
                st.markdown(f"""
                <div class="almost-info-card">
                    <div class="left">
                        <span class="info-icon">ℹ️</span>
                        <div>
                            <div class="info-title">Almost Eligible Schemes</div>
                            <div class="info-sub">You may also be eligible for other schemes. Explore more to know!</div>
                        </div>
                    </div>
                </div>
                """, unsafe_allow_html=True)

        with tab2:
            if not almost:
                st.info("No near-match schemes found.")
            for scheme in almost:
                icon = CATEGORY_ICONS.get(scheme["category"], "📋")
                st.markdown(f"""
                <div class="scheme-card" style="border-color: #FED7AA;">
                    <div class="scheme-icon-circle almost-icon">{icon}</div>
                    <div class="scheme-info">
                        <div class="scheme-name-row">
                            <span class="scheme-name" style="color:#9A3412;">{scheme['schemeName']}</span>
                            <span class="badge almost">Almost Eligible</span>
                        </div>
                        <div class="scheme-benefit">{scheme['benefits']}</div>
                    </div>
                    <div class="scheme-actions">
                        <a class="official-link" href="{scheme['officialWebsiteUrl']}" target="_blank">
                            Official Website ↗
                        </a>
                    </div>
                </div>
                """, unsafe_allow_html=True)

                with st.expander(f"📖 View Details — {scheme['schemeName']}", expanded=False):
                    st.markdown(f"""
                    <div class="details-expander">
                        <h4>📋 How to Apply</h4>
                        <p>{scheme['howToApply']}</p>
                        <h4 style="margin-top:14px;">📎 Required Documents</h4>
                        <ul>{''.join(f'<li>{d}</li>' for d in scheme['requiredDocuments'])}</ul>
                        <h4 style="margin-top:14px;">📝 Special Rules</h4>
                        <p>{scheme['eligibilityCriteria']['specialRules']}</p>
                        <h4 style="margin-top:14px;">ℹ️ Source Note</h4>
                        <p>{scheme['sourceNote']}</p>
                    </div>
                    """, unsafe_allow_html=True)


# ─────────────────────────────────────────────────────────
# MAIN ROUTER
# ─────────────────────────────────────────────────────────
def main():
    inject_css()

    page = st.session_state.page
    if page == "landing":
        render_landing()
    elif page == "form":
        render_form()
    elif page == "processing":
        render_processing()
    elif page == "results":
        render_results()


if __name__ == "__main__":
    main()
