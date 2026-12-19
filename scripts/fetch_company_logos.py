import base64
import io
import json
import re
import tarfile
import urllib.request
from pathlib import Path

ASSETS_DIR = Path(__file__).resolve().parent.parent / "assets"
LOGOS_DIR = ASSETS_DIR / "logos"
LOBEHUB_TARBALL = "https://registry.npmmirror.com/@lobehub/icons-static-svg/-/icons-static-svg-1.107.0.tgz"
THINKING_MACHINES_ICON = "https://thinkingmachines.ai/images/apple-touch-icon.png"

# (org_key, output_filename, source_svg_name_in_tarball, mode)
ICON_MAP = [
    ("Anthropic", "anthropic.svg", "anthropic.svg", "mono"),
    ("OpenAI", "openai.svg", "openai.svg", "mono"),
    ("Google", "google.svg", "google-color.svg", "color"),
    ("Meta", "meta.svg", "meta-color.svg", "color"),
    ("Alibaba", "alibaba.svg", "qwen-color.svg", "bright-blue"),
    ("DeepSeek", "deepseek.svg", "deepseek-color.svg", "color"),
    ("Zhipu AI", "zhipu.svg", "zhipu-color.svg", "bright-blue"),
    ("Moonshot AI", "moonshot.svg", "moonshot.svg", "mono"),
    ("xAI", "xai.svg", "xai.svg", "mono"),
    ("Tencent", "tencent.svg", "tencent-color.svg", "bright-blue"),
    ("MiniMax", "minimax.svg", "minimax-color.svg", "color"),
    ("Mistral", "mistral.svg", "mistral-color.svg", "color"),
    ("NVIDIA", "nvidia.svg", "nvidia-color.svg", "color"),
    ("StepFun", "stepfun.svg", "stepfun-color.svg", "color"),
    ("Xiaomi", "xiaomi.svg", "xiaomimimo.svg", "mono"),
    ("Upstage", "upstage.svg", "upstage-color.svg", "color"),
    ("Reflection AI", "reflection.svg", "reflection-color.svg", "reflection"),
    ("Amazon", "amazon.svg", "aws-color.svg", "aws"),
    ("Synlan", "synlan.svg", "spark-color.svg", "color"),
]


def normalize_svg(svg_text: str, mode: str) -> str:
    text = svg_text.strip()
    text = re.sub(r'\bwidth="1em"', 'width="24"', text, flags=re.IGNORECASE)
    text = re.sub(r'\bheight="1em"', 'height="24"', text, flags=re.IGNORECASE)

    if mode == "mono":
        text = re.sub(r'currentColor', '#f3f2ee', text, flags=re.IGNORECASE)
        text = re.sub(r'fill="#(?:000|000000|111|111111|222|222222)"', 'fill="#f3f2ee"', text, flags=re.IGNORECASE)
        text = re.sub(r'stroke="#(?:000|000000|111|111111|222|222222)"', 'stroke="#f3f2ee"', text, flags=re.IGNORECASE)
        m_svg = re.match(r'<svg\b([^>]*)>', text, flags=re.IGNORECASE)
        if m_svg and 'fill=' not in m_svg.group(1).lower():
            text = text.replace(m_svg.group(0), f'<svg{m_svg.group(1)} fill="#f3f2ee">', 1)
    elif mode == "bright-blue":
        text = re.sub(r'#082[Dd][Ff]{2}', '#5c7cff', text)
        text = re.sub(r'#0052[Dd]9', '#3892ff', text)
        text = re.sub(r'#3859[Ff]{2}', '#6884ff', text)
    elif mode == "aws":
        text = re.sub(r'currentColor|#252[Ff]3[Ee]|#232[Ff]3[Ee]|#000000|#000\b', '#f3f2ee', text, flags=re.IGNORECASE)
    elif mode == "reflection":
        text = re.sub(r'#1[Ee]3207', '#9be15d', text)
    return text


def to_data_uri(path: Path) -> str:
    raw = path.read_bytes()
    b64 = base64.b64encode(raw).decode("ascii")
    mime = "image/svg+xml" if path.suffix.lower() == ".svg" else "image/png"
    return f"data:{mime};base64,{b64}"


def main():
    LOGOS_DIR.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(LOBEHUB_TARBALL, headers={"User-Agent": "Mozilla/5.0"})
    raw = urllib.request.urlopen(req, timeout=30).read()

    needed = {src: (org, out, mode) for org, out, src, mode in ICON_MAP}
    extracted = {}

    with tarfile.open(fileobj=io.BytesIO(raw), mode="r:gz") as tf:
        for member in tf.getmembers():
            fname = member.name.split("/")[-1]
            if fname in needed:
                org, out_name, mode = needed[fname]
                content = tf.extractfile(member).read().decode("utf-8")
                norm = normalize_svg(content, mode)
                (LOGOS_DIR / out_name).write_text(norm, encoding="utf-8")
                fills = sorted(set(re.findall(r'(?:fill|stroke|stop-color)="([^"]+)"', norm, re.I)))
                extracted[out_name] = (org, fills)

    for out_name, (org, fills) in sorted(extracted.items()):
        print(f"{out_name} ({org}): {fills}")

    missing = [out for _, out, _, _ in ICON_MAP if out not in extracted]
    if missing:
        raise RuntimeError(f"Missing SVGs: {missing}")

    req_tm = urllib.request.Request(THINKING_MACHINES_ICON, headers={"User-Agent": "Mozilla/5.0"})
    tm_bytes = urllib.request.urlopen(req_tm, timeout=15).read()
    if len(tm_bytes) < 500 or tm_bytes[:4] != b"\x89PNG":
        raise RuntimeError(f"Invalid PNG from {THINKING_MACHINES_ICON}: {len(tm_bytes)} bytes")
    tm_path = LOGOS_DIR / "thinking-machines.png"
    tm_path.write_bytes(tm_bytes)
    print(f"thinking-machines.png: PNG {len(tm_bytes)} bytes OK")

    bundle = {}
    cnml_seal = ASSETS_DIR / "cnml-logo.svg"
    if cnml_seal.exists():
        bundle["CNML"] = to_data_uri(cnml_seal)
    for org, out_name, _, _ in ICON_MAP:
        bundle[org] = to_data_uri(LOGOS_DIR / out_name)
    bundle["Thinking Machines"] = to_data_uri(tm_path)

    js_path = ASSETS_DIR / "logos-data.js"
    js_path.write_text(
        "window.CNML_LOGOS = " + json.dumps(bundle, ensure_ascii=False) + ";\n",
        encoding="utf-8",
    )
    print(f"Generated {js_path} with {len(bundle)} embedded logos ({js_path.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
