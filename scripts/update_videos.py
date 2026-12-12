"""Refresh assets/data/videos.js from the channel's public YouTube feed.

Runs on GitHub (see .github/workflows/update-videos.yml). Free, no API key.
The feed lists the latest 15 uploads, so older videos already in the file are kept.
A video counts as a Short when youtube.com/shorts/<id> answers 200 instead of redirecting.
"""
import json
import pathlib
import re
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

CHANNEL_ID = "UCp6WhTcg6hrIiF6tMUDLjEw"
FEED = f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}"
FILE = pathlib.Path(__file__).resolve().parent.parent / "assets" / "data" / "videos.js"
NS = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}
UA = {"User-Agent": "Mozilla/5.0 (torqueandtomorrow.github.io updater)"}


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None


def is_short(vid):
    opener = urllib.request.build_opener(NoRedirect)
    req = urllib.request.Request(f"https://www.youtube.com/shorts/{vid}", headers=UA, method="HEAD")
    try:
        return opener.open(req, timeout=20).status == 200
    except urllib.error.HTTPError:
        return False  # 3xx redirect to /watch means a normal video
    except Exception:
        return None   # unknown: keep whatever we had


def load_existing():
    if not FILE.exists():
        return []
    m = re.search(r"window\.TT_VIDEOS\s*=\s*(\[.*\])\s*;", FILE.read_text(encoding="utf-8"), re.S)
    return json.loads(m.group(1)) if m else []


def fetch_feed(tries=4):
    """YouTube's feed sometimes answers 5xx for a few minutes. Retry, then give up quietly."""
    for n in range(1, tries + 1):
        try:
            with urllib.request.urlopen(urllib.request.Request(FEED, headers=UA), timeout=30) as r:
                return ET.fromstring(r.read())
        except (urllib.error.URLError, TimeoutError, ET.ParseError) as e:
            print(f"Feed attempt {n}/{tries} failed: {e}")
            if n < tries:
                time.sleep(30 * n)
    return None


def main():
    root = fetch_feed()
    if root is None:
        print("::warning::YouTube feed unavailable; video list left unchanged. Next scheduled run will retry.")
        return
    old = {v["id"]: v for v in load_existing()}
    fresh = []
    for e in root.findall("a:entry", NS):
        vid = e.findtext("yt:videoId", namespaces=NS)
        title = (e.findtext("a:title", namespaces=NS) or "").strip()
        published = (e.findtext("a:published", namespaces=NS) or "")[:10]
        prev = old.pop(vid, {})
        short = is_short(vid)
        if short is None:  # check failed: keep the old answer
            short = prev.get("type") == "short"
        fresh.append({"id": vid, "title": title or prev.get("title", ""),
                      "type": "short" if short else "video", "published": published})
    # newest first from the feed, then anything older we already had
    rows = fresh + list(old.values())
    body = ",\n".join("  " + json.dumps(v, ensure_ascii=False) for v in rows)
    text = ("/* Torque & Tomorrow video list. Newest first. type: \"video\" or \"short\".\n"
            "   Updated automatically by .github/workflows/update-videos.yml. You can also edit it by hand. */\n"
            f"window.TT_VIDEOS = [\n{body}\n];\n")
    if FILE.read_text(encoding="utf-8") != text if FILE.exists() else True:
        FILE.write_text(text, encoding="utf-8")
        print(f"Updated: {len(rows)} items")
    else:
        print("No change")


if __name__ == "__main__":
    main()
