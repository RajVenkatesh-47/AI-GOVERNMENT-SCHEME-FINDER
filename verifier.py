from urllib.parse import urlparse
import re

# Central allowlist of trusted government and quasi-government organization domains
OFFICIAL_ALLOWLIST = {
    "gov.in",
    "nic.in",
    "myscheme.gov.in",
    "india.gov.in",
    "pib.gov.in",
    "upsc.gov.in",
    "ssc.gov.in",
    "ibps.in",
    "sbi.co.in",
    "rbi.org.in",
    "licindia.in",
    "drdo.gov.in",
    "isro.gov.in",
    "joinindianarmy.nic.in",
    "joinindiannavy.gov.in",
    "indianairforce.nic.in",
    "nta.ac.in",
    "aiims.edu",
    "iitb.ac.in",
    "iitd.ac.in",
    "iitm.ac.in",
    "iitk.ac.in",
    "iitkgp.ac.in",
}

# Known third-party / non-official job aggregator domains to explicitly reject
UNOFFICIAL_DISCOVERY_DOMAINS = {
    "linkedin.com",
    "indeed.com",
    "naukri.com",
    "internshala.com",
    "glassdoor.com",
    "telegram.me",
    "telegram.org",
    "t.me",
    "youtube.com",
    "youtu.be",
    "facebook.com",
    "twitter.com",
    "x.com",
    "instagram.com",
    "freejobalert.com",
    "sarkariresult.com",
    "jagranjosh.com",
    "freshersnow.com",
    "testbook.com",
    "careerpower.in",
}

def extract_domain(url: str) -> str:
    if not url:
        return ""
    if not url.startswith(("http://", "https://")):
        url = "https://" + url
    try:
        parsed = urlparse(url)
        netloc = parsed.netloc.lower()
        # Remove port if present
        if ":" in netloc:
            netloc = netloc.split(":")[0]
        return netloc
    except Exception:
        return ""

def is_official_government_domain(url: str) -> bool:
    """
    Checks if a given URL belongs to an official government domain (.gov.in, .nic.in, or allowlisted domain).
    """
    domain = extract_domain(url)
    if not domain:
        return False

    # Check for direct suffix matches
    if domain.endswith(".gov.in") or domain.endswith(".nic.in"):
        return True

    # Check against allowlist (exact or subdomain match)
    for allowed in OFFICIAL_ALLOWLIST:
        if domain == allowed or domain.endswith("." + allowed):
            return True

    return False

def verify_source_link(url: str) -> dict:
    """
    Evaluates a source URL and returns verification status and badge metadata.
    """
    domain = extract_domain(url)
    if not domain:
        return {
            "status": "✕ Official Source Not Verified",
            "is_official": False,
            "badge_class": "bg-red-100 text-red-800 border-red-200",
            "message": "Official application link could not be verified."
        }

    # Check if domain is in non-official aggregator list
    is_aggregator = any(domain == un or domain.endswith("." + un) for un in UNOFFICIAL_DISCOVERY_DOMAINS)

    if is_official_government_domain(url):
        return {
            "status": "✓ Official Source Verified",
            "is_official": True,
            "badge_class": "bg-green-100 text-green-800 border-green-200",
            "message": f"Verified official source ({domain})"
        }
    elif is_aggregator:
        return {
            "status": "✕ Official Source Not Verified",
            "is_official": False,
            "badge_class": "bg-red-100 text-red-800 border-red-200",
            "message": "Discovery source only. Official recruitment link could not be verified on government domain."
        }
    else:
        return {
            "status": "⚠ Verification Pending",
            "is_official": False,
            "badge_class": "bg-amber-100 text-amber-800 border-amber-200",
            "message": f"Unconfirmed domain ({domain}). Verify eligibility on official government site."
        }

def sanitize_url(url: str) -> str:
    """
    Sanitizes external URL to prevent javascript: or SSRF injections.
    """
    if not url:
        return ""
    url = url.strip()
    if url.startswith(("javascript:", "data:", "vbscript:")):
        return ""
    if not url.startswith(("http://", "https://")):
        url = "https://" + url
    return url
