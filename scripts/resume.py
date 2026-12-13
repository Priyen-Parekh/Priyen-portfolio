"""Generate the public résumé. Run python3 scripts/resume.py after installing reportlab."""
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas

OUT = Path(__file__).resolve().parents[1] / "public" / "Priyen-Parekh-Resume.pdf"
LEFT, RIGHT = 35, letter[0] - 35
INK, BODY, SLATE = "#10233E", "#24374D", "#405774"
BLUE, HAIRLINE = "#125CAF", "#B5C8DD"
REG, BOLD = "Helvetica", "Helvetica-Bold"
EMAIL, PORTFOLIO = "thepriyen@outlook.com", "https://www.priyen.xyz"
GITHUB = "https://github.com/Priyen-Parekh"
LINKEDIN = "https://www.linkedin.com/in/priyen-parekh-smu"
PAPER = "https://doi.org/10.1109/ICECET65726.2026.11633264"
PREPRINT = "https://arxiv.org/abs/2611.23560"
PDF = canvas.Canvas(str(OUT), pagesize=letter, pageCompression=1)
PDF.setTitle("Priyen Parekh | AI & Machine Learning Engineer")
PDF.setAuthor("Priyen Parekh")
PDF.setSubject("Professional experience, applied AI research and engineering projects")
PDF.setCreator("Priyen Parekh")
HEIGHT = letter[1]
errors = []


def rule(x1, x2, top, color=HAIRLINE, weight=0.6):
    PDF.setStrokeColor(HexColor(color))
    PDF.setLineWidth(weight)
    PDF.line(x1, HEIGHT - top, x2, HEIGHT - top)


def text(value, top, x=LEFT, font=REG, size=10.3, color=BODY, href=None, limit=RIGHT, right=False):
    width = stringWidth(value, font, size)
    if right:
        x -= width
    if x + width > limit + 0.1:
        errors.append(f"{value[:52]}... too long by {x + width - limit:.1f} pt")
    PDF.setFillColor(HexColor(color))
    PDF.setFont(font, size)
    PDF.drawString(x, HEIGHT - top, value)
    if href:
        PDF.linkURL(href, (x, HEIGHT - top - 2, x + width, HEIGHT - top + size), relative=0, thickness=0)
    return x if right else x + width


def section(label, top, note=None):
    end = text(label.upper(), top, font=BOLD, size=10.2, color=BLUE)
    stop = RIGHT
    if note:
        stop = text(note, top, x=RIGHT, size=9.5, color=SLATE, right=True) - 11
    rule(end + 11, stop, top - 3.6)
    return top + 18


def entry(title, dates, top, sub, lines, href=None):
    stop = RIGHT - stringWidth(dates, REG, 9.5)
    text(title, top, font=BOLD, size=11.05, color=INK, limit=stop - 8)
    text(dates, top, x=stop, size=9.5, color=SLATE)
    text(sub, top + 13.2, size=9.8, color=BLUE if href else SLATE, href=href)
    line_y = top + 13.2
    for line in lines:
        line_y += 13.5
        text(line, line_y)
    return line_y


def inline(title, body, top, href=None, date=None):
    end = text(title, top, font=BOLD, size=10.3, color=BLUE if href else INK, href=href)
    limit = RIGHT - stringWidth(date, REG, 9.5) - 8 if date else RIGHT
    text(body, top, x=end + 7, limit=limit)
    if date:
        text(date, top, x=RIGHT, size=9.5, color=SLATE, right=True)
    return top


def header():
    text("Priyen Parekh", 52, font=BOLD, size=30, color=INK)
    text("AI & Machine Learning Engineer", 72, size=14, color=BLUE)
    start = RIGHT - stringWidth(EMAIL, REG, 10.5)
    text("Dallas, Texas   /   ", 44, x=start, size=10.5, color=SLATE, right=True)
    text(EMAIL, 44, x=start, size=10.5, color=BLUE, href="mailto:" + EMAIL)
    links = [("www.priyen.xyz", PORTFOLIO), ("LinkedIn", LINKEDIN), ("GitHub", GITHUB)]
    x = RIGHT - stringWidth("   /   ".join(label for label, _ in links), REG, 10.5)
    for label, url in links:
        x = text(label, 64, x=x, size=10.5, color=BLUE, href=url)
        if url != GITHUB:
            x = text("   /   ", 64, x=x, size=10.5, color=SLATE)


def render():
    header()
    y = section("Applied research", 100, "Academic Researcher  /  Southern Methodist University, Dallas, Texas")
    y = entry(
        "L3CV: A Framework for Legal Contextual Citation Checking and Verification",
        "August 2025 – July 2026", y,
        "IEEE conference paper  /  Oral presentation at ICECET 2026, Rome, Italy",
        [
            "Built a Flask pipeline to check citation format, rank CourtListener matches and assess context with an LLM ensemble.",
            "In a study of 120 citations, L3CV reached 97% citation existence accuracy and accepted 4% of fabricated citations.",
        ],
        PAPER,
    )
    y = entry(
        "FACET: Facet Aware Contrastive Embeddings for Traits",
        "January 2026 – November 2026", y + 23,
        "arXiv preprint  /  Equal contributor  /  Big Five estimation from life narratives",
        [
            "Combined frozen Mistral embeddings with a transformer encoding 75 psycholinguistic features from life interviews.",
            "Used contrastive learning to model 30 facets, then pooled them with attention to estimate five continuous scores.",
            "On 266 held-out interviews, the model explained 32.8% of variation in Openness scores and 0.8% in Neuroticism.",
        ],
        PREPRINT,
    )

    y = section("Professional experience", y + 27)
    y = entry(
        "Information Technology Specialist", "February 2025 – December 2026", y,
        "Office of Information Technology, Southern Methodist University  /  Dallas, Texas",
        [
            "Diagnosed software and peripheral issues for university staff and supported VPN, single sign-on and Canvas access.",
            "Triaged and escalated complex requests and wrote resolution notes for the internal knowledge base.",
        ],
    )
    y = entry(
        "Technology & Operations Lead", "June 2023 – January 2025", y + 22,
        "Shreeji Polymers  /  Ahmedabad, India",
        [
            "Digitized inventory and production reporting with Python and SQL. Deployed internal tools with Vercel and Neon.",
            "Built interactive dashboards for operations staff and coordinated logistics and supply chain activities.",
        ],
    )
    y = entry(
        "Machine Learning Engineer", "July 2021 – July 2023", y + 22,
        "Maxgen Technologies Pvt. Ltd.  /  India",
        [
            "Developed and deployed predictive models with Python and TensorFlow. Helped engineering teams integrate NLP",
            "features and automated data preparation with Pandas and NumPy.",
        ],
    )

    y = section("Selected engineering projects", y + 27)
    y = inline("Reno", "Built an LLM agent that selects Python tools to clean tables, summarize data and create charts.", y)
    y = inline("Brain Tumor MRI Classification", "Compared a CNN with frozen and selectively fine-tuned Swin models in PyTorch.",
               y + 15, GITHUB + "/MLNN/blob/main/Fine-Tuning-Swin-Transformer.html")
    y = inline("Mars Terrain Segmentation", "Adapted a transformer to RGB rover images with separate terrain and edge outputs.",
               y + 15, GITHUB + "/MLNN/blob/main/Fine-Tuning-U-Net.html")

    y = section("Education", y + 27)
    y = entry(
        "Master’s in Computer Science, Major in Artificial Intelligence", "January 2025 – December 2026", y,
        "Southern Methodist University, Bobby B. Lyle School of Engineering  /  Dallas, Texas  /  GPA 3.5/4.0", [],
    )
    y = entry(
        "Bachelor of Engineering in Computer Science Engineering (AI/ML)", "June 2020 – June 2024", y + 22,
        "Gujarat Technological University  /  Ahmedabad, India  /  GPA 3.71/4.00", [],
    )

    y = section("Technical skills", y + 27)
    y = inline("AI & data", "Python, SQL, PyTorch, TensorFlow, scikit-learn, Hugging Face Transformers, Pandas, NumPy", y)
    y = inline("Engineering", "JavaScript, Flask, PostgreSQL, Git, Docker, Vercel, Neon, AWS", y + 15)
    y = section("Credentials & coursework", y + 26)
    y = inline("DeepLearning.AI & Stanford Online", "Supervised Machine Learning: Regression and Classification",
               y, date="Dec 2026")
    y = inline("Pearson / Certiport", "Information Technology Specialist — Databases", y + 15, date="Dec 2026")
    y = inline("Pearson / Certiport", "Information Technology Specialist — Artificial Intelligence", y + 15, date="Nov 2026")
    y = inline("AWS Training & Certification", "AWS Databases for Agentic AI Demonstrated", y + 15, date="Nov 2026")

    if HEIGHT - y < 28:
        errors.append(f"Insufficient bottom margin: {HEIGHT - y:.1f} pt")
    if errors:
        raise ValueError("\n".join(errors))
    PDF.showPage()
    PDF.save()
    print(f"Wrote {OUT.name} with {HEIGHT - y:.1f} pt remaining below the last baseline.")


if __name__ == "__main__":
    render()
