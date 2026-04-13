"""
URL Validator & Analyzer
A utility to validate, parse, and analyze URLs without external libraries.
Author: joblesskid-2510
"""

import re
from urllib.parse import urlparse, parse_qs


def is_valid_url(url):
    """
    Validate a URL using regex pattern matching.
    Returns True if the URL is valid, False otherwise.
    """
    pattern = re.compile(
        r'^(https?|ftp)://'                # scheme
        r'(?:(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+[A-Z]{2,6}\.?|'  # domain
        r'localhost|'                       # localhost
        r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})'  # or IP address
        r'(?::\d+)?'                        # optional port
        r'(?:/?|[/?]\S+)$', re.IGNORECASE)
    return re.match(pattern, url) is not None


def parse_url(url):
    """
    Parse a URL into its components.
    Returns a dictionary with scheme, netloc, path, params, query, fragment.
    """
    parsed = urlparse(url)
    return {
        "scheme": parsed.scheme,
        "netloc": parsed.netloc,
        "hostname": parsed.hostname,
        "port": parsed.port,
        "path": parsed.path,
        "params": parsed.params,
        "query": parsed.query,
        "query_params": parse_qs(parsed.query),
        "fragment": parsed.fragment,
    }


def extract_domain(url):
    """Extract the domain name from a URL."""
    parsed = urlparse(url)
    domain = parsed.hostname or ""
    if domain.startswith("www."):
        domain = domain[4:]
    return domain


def is_secure(url):
    """Check if the URL uses HTTPS."""
    return urlparse(url).scheme == "https"


def get_file_extension(url):
    """Get the file extension from the URL path, if any."""
    path = urlparse(url).path
    if "." in path.split("/")[-1]:
        return path.split(".")[-1]
    return None


def has_query_params(url):
    """Check if the URL contains query parameters."""
    return bool(urlparse(url).query)


def normalize_url(url):
    """
    Normalize a URL by:
    - Converting scheme and host to lowercase
    - Removing default ports (80 for http, 443 for https)
    - Removing trailing slash
    - Removing fragment
    """
    parsed = urlparse(url)
    scheme = parsed.scheme.lower()
    hostname = (parsed.hostname or "").lower()
    port = parsed.port

    # Remove default ports
    if (scheme == "http" and port == 80) or (scheme == "https" and port == 443):
        port = None

    netloc = hostname
    if port:
        netloc = f"{hostname}:{port}"

    path = parsed.path.rstrip("/") or "/"
    query = parsed.query

    normalized = f"{scheme}://{netloc}{path}"
    if query:
        normalized += f"?{query}"

    return normalized


def compare_urls(url1, url2):
    """Compare two URLs after normalization."""
    return normalize_url(url1) == normalize_url(url2)


def analyze_url(url):
    """Perform a complete analysis of a URL and print results."""
    print(f"\n{'=' * 60}")
    print(f"  URL Analysis: {url}")
    print(f"{'=' * 60}")

    valid = is_valid_url(url)
    print(f"  Valid:           {'✅ Yes' if valid else '❌ No'}")

    if not valid:
        print(f"{'=' * 60}\n")
        return

    components = parse_url(url)
    print(f"  Secure (HTTPS):  {'🔒 Yes' if is_secure(url) else '🔓 No'}")
    print(f"  Domain:          {extract_domain(url)}")
    print(f"  Scheme:          {components['scheme']}")
    print(f"  Hostname:        {components['hostname']}")
    print(f"  Port:            {components['port'] or 'default'}")
    print(f"  Path:            {components['path'] or '/'}")

    ext = get_file_extension(url)
    if ext:
        print(f"  File Extension:  .{ext}")

    if has_query_params(url):
        print(f"  Query String:    {components['query']}")
        print(f"  Query Params:")
        for key, values in components['query_params'].items():
            print(f"    - {key}: {', '.join(values)}")

    if components['fragment']:
        print(f"  Fragment:        #{components['fragment']}")

    print(f"  Normalized:      {normalize_url(url)}")
    print(f"{'=' * 60}\n")


# --- Demo ---
if __name__ == "__main__":
    test_urls = [
        "https://www.example.com/path/to/page?name=John&age=30#section1",
        "http://localhost:8080/api/v1/users",
        "https://github.com/HarshwardhanPatil07/Contribution",
        "ftp://files.example.com/documents/report.pdf",
        "not-a-valid-url",
        "https://WWW.Example.COM:443/Path/?q=test",
        "http://192.168.1.1:3000/dashboard",
    ]

    print("🔗 URL Validator & Analyzer\n")
    for url in test_urls:
        analyze_url(url)

    # Compare URLs
    print("\n📊 URL Comparison:")
    url_a = "https://WWW.Example.COM:443/path/"
    url_b = "https://www.example.com/path"
    print(f"  '{url_a}'")
    print(f"  '{url_b}'")
    print(f"  Same after normalization? {'✅ Yes' if compare_urls(url_a, url_b) else '❌ No'}")
