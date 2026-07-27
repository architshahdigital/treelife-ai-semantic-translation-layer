import sys
sys.path.append('/Users/ashokshah/Library/Python/3.9/lib/python/site-packages')

from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
)
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super(NumberedCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_number(num_pages)
            super(NumberedCanvas, self).showPage()
        super(NumberedCanvas, self).save()

    def draw_page_number(self, page_count):
        self.saveState()
        self.setFont("Helvetica", 8)
        self.setFillColor(colors.HexColor("#64748B"))
        
        # Header text
        self.drawString(54, 750, "Treelife AI Technical Assessment — Layman Walkthrough Guide")
        self.setStrokeColor(colors.HexColor("#E2E8F0"))
        self.setLineWidth(0.5)
        self.line(54, 742, 558, 742)
        
        # Footer text
        page_text = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(558, 36, page_text)
        self.drawString(54, 36, "Archit Shah — Layman Interview Script (Treelife Founders Office)")
        self.line(54, 48, 558, 48)
        self.restoreState()

def build_pdf(filename="Treelife_AI_Walkthrough_Prep_Guide_Archit_Shah.pdf"):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=64,
        bottomMargin=64
    )

    styles = getSampleStyleSheet()

    PRIMARY = colors.HexColor("#0F172A")    # Deep Slate
    ACCENT = colors.HexColor("#0D9488")     # Teal
    SECONDARY = colors.HexColor("#334155")  # Dark Slate Text
    BG_LIGHT = colors.HexColor("#F8FAFC")   # Light Gray Card
    BORDER_CLR = colors.HexColor("#CBD5E1") # Slate Border

    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        textColor=PRIMARY,
        spaceAfter=4
    )

    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13,
        textColor=ACCENT,
        spaceAfter=10
    )

    h1_style = ParagraphStyle(
        'Heading1_Custom',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=15,
        textColor=PRIMARY,
        spaceBefore=10,
        spaceAfter=5
    )

    h2_style = ParagraphStyle(
        'Heading2_Custom',
        parent=styles['Heading3'],
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=13,
        textColor=ACCENT,
        spaceBefore=6,
        spaceAfter=3
    )

    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=SECONDARY,
        spaceAfter=5
    )

    script_style = ParagraphStyle(
        'Script_Text',
        parent=styles['Normal'],
        fontName='Helvetica-Oblique',
        fontSize=9,
        leading=13.5,
        textColor=colors.HexColor("#1E293B"),
        spaceAfter=5
    )

    story = []

    # Title Banner
    story.append(Paragraph("Treelife AI Walkthrough — Plain English Layman Script", title_style))
    story.append(Paragraph("ZERO-JARGON INTERVIEW & DEMO GUIDE | PREPARED FOR ARCHIT SHAH", subtitle_style))
    story.append(HRFlowable(width="100%", thickness=1.5, color=ACCENT, spaceAfter=8))

    # Introduction Card
    pitch_box = [
        [Paragraph("<b>The 30-Second Opening Pitch (Say this at the start of the call):</b>", h2_style)],
        [Paragraph('"Hi team, thank you for setting up this call. My goal for this assignment was simple: <b>don\'t just write a presentation, but build something that actually solves real business problems.</b><br/><br/>'
                   'I completed all 3 tasks:<br/>'
                   '• <b>Task A:</b> Created a company-wide <b>Company Recipe Book (Prompt Library)</b> so staff can use AI reliably.<br/>'
                   '• <b>Task B:</b> Designed a <b>Smart Legal Assistant</b> that cuts contract drafting & review time by 70% while keeping human partners in control of risk.<br/>'
                   '• <b>Task D:</b> Built a working web application called the <b>Smart Office Detective</b> that understands how employees actually use their software in real life, even when it\'s messy."', script_style)]
    ]
    pitch_table = Table(pitch_box, colWidths=[504])
    pitch_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor("#F0FDFA")),
        ('BOX', (0, 0), (-1, -1), 1, ACCENT),
        ('PADDING', (0, 0), (-1, -1), 8),
    ]))
    story.append(pitch_table)
    story.append(Spacer(1, 10))

    # Task A Section
    story.append(Paragraph("1. Task A: The Prompt Library (The \"Company Recipe Book\")", h1_style))
    story.append(Paragraph("<b>The Everyday Analogy to Explain This:</b><br/>"
                           "\"Think of the Prompt Library like a <b>shared company recipe book</b>. Instead of every employee guessing how to ask AI for help, we give them proven, tested recipes. Important recipes—like checking a legal contract—have a 'Partner Signature Required' stamp so junior staff don't make mistakes.\"", body_style))
    
    ta_data = [
        [Paragraph("<b>What to Say (Simple Script)</b>", body_style), Paragraph("<b>Why It Matters to Treelife</b>", body_style)],
        [Paragraph('"We organized prompts by company teams (Legal, Financial, Compliance). Each prompt has a clear owner and a risk rating (Low, Medium, High)."', script_style),
         Paragraph("Stops staff from using dangerous or unverified AI prompts for official client work.", body_style)],
        [Paragraph('"High-risk prompts require a Partner sign-off before going into the official library."', script_style),
         Paragraph("Ensures legal & financial compliance without needing an AI expert in the room.", body_style)]
    ]
    ta_table = Table(ta_data, colWidths=[250, 254])
    ta_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), PRIMARY),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
        ('BOX', (0, 0), (-1, -1), 0.5, BORDER_CLR),
        ('GRID', (0, 0), (-1, -1), 0.5, BORDER_CLR),
        ('PADDING', (0, 0), (-1, -1), 5),
    ]))
    story.append(ta_table)
    story.append(Spacer(1, 10))

    # Task B Section
    story.append(Paragraph("2. Task B: The Legal Team Workflow (The \"Smart Legal Assistant\")", h1_style))
    story.append(Paragraph("<b>The Everyday Analogy to Explain This:</b><br/>"
                           "\"Lawyers spend 40% of their day reading 30-page contracts line by line just to catch small changes. We created a system that works like a traffic light: 🟢 <b>Green</b> for standard safe sentences, 🟡 <b>Yellow</b> for minor edits, and 🔴 <b>RED</b> for dangerous changes (like unlimited liability). Lawyers only spend time reading the RED items.\"", body_style))
    
    tb_flow = [
        [Paragraph("<b>Simple 3-Step Process Flow:</b>", h2_style)],
        [Paragraph("<b>Step 1 (Intake):</b> Client fills out a simple form → First draft generated in 3 minutes.<br/>"
                   "<b>Step 2 (Smart Review):</b> Computer highlights changes in Green, Yellow, and RED.<br/>"
                   "<b>Step 3 (Human Gate):</b> Partner ONLY reviews RED items, signs off via e-signature.", body_style)]
    ]
    tb_table = Table(tb_flow, colWidths=[504])
    tb_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), BG_LIGHT),
        ('BOX', (0, 0), (-1, -1), 0.5, BORDER_CLR),
        ('PADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(tb_table)
    story.append(Spacer(1, 6))

    story.append(Paragraph("<b>What We NEVER Let the Computer Do (Crucial Rule):</b>", h2_style))
    story.append(Paragraph('"We NEVER let the computer make final decisions on high-risk clauses—like liability limits, business ownership, or exit payouts. If the computer makes a mistake there, a client could get sued or go bankrupt. A human legal partner MUST check and approve those items."', script_style))
    story.append(Spacer(1, 10))

    # Task D Section
    story.append(Paragraph("3. Task D: Semantic Business Data Translation Layer (The \"Smart Office Detective\")", h1_style))
    story.append(Paragraph("<b>The Everyday Analogy to Explain This (The Core Software):</b><br/>"
                           "\"Imagine an office where the official filing cabinet is empty because employees hate using it. Instead, employees write who owns a customer deal on a sticky note, and when a deal dies, they throw it into a 'Dead Leads' box in the corner.<br/><br/>"
                           "A standard computer ONLY looks inside the empty filing cabinet and tells the boss: <b>'0 deals found'</b>. That makes the boss angry because everyone knows Garima has deals.<br/><br/>"
                           "What we built is a <b>Smart Office Detective</b>. It walks into the room, notices how employees ACTUALLY work, reads the sticky notes (including nicknames like 'Gari'), checks the 'Dead Leads' box, and gives the boss the EXACT right answer with an explanation.\"", body_style))

    story.append(Spacer(1, 4))
    story.append(Paragraph("<b>Live Demo Walkthrough (What to click and say during screen share):</b>", h2_style))
    
    demo_data = [
        [Paragraph("<b>Screen Step</b>", body_style), Paragraph("<b>What You Click</b>", body_style), Paragraph("<b>What You Say (Simple Script)</b>", body_style)],
        [Paragraph("1. CRM Demo", body_style), Paragraph("Click <i>'How many open deals does Garima own?'</i>", body_style), Paragraph('"Look here: the official owner field is blank. But our software reads the custom column, finds her nicknames Gari and Garima S., and excludes dead leads. Total = 3 deals."', script_style)],
        [Paragraph("2. Zero Result", body_style), Paragraph("Click <i>'How many open deals does Rahul own?'</i>", body_style), Paragraph('"Instead of saying zero, the system explains WHY: Rahul has 3 deals total, but ALL 3 are in Dead Leads or Lost. Zero active deals remain."', script_style)],
        [Paragraph("3. Test Suite", body_style), Paragraph("Click <b>'Test Your Own CRM / API'</b> modal", body_style), Paragraph('"Your team can paste your own raw client data or connect your live CRM link right here to test it live!"', script_style)]
    ]
    demo_table = Table(demo_data, colWidths=[80, 180, 244])
    demo_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), ACCENT),
        ('BOX', (0, 0), (-1, -1), 0.5, BORDER_CLR),
        ('GRID', (0, 0), (-1, -1), 0.5, BORDER_CLR),
        ('PADDING', (0, 0), (-1, -1), 5),
    ]))
    story.append(demo_table)
    story.append(Spacer(1, 10))

    # Section 4: Layman Q&A
    story.append(Paragraph("4. Simple Answers to Founder Questions (No Jargon)", h1_style))
    
    simple_qa = [
        ("Q1: In plain English, why is standard software bad at answering business questions?",
         "Answer: Because standard software assumes people follow rules. In real companies, people type nicknames, leave official fields blank, and make up their own folder names. Standard software looks for textbook rules, finds nothing, and reports zero. Our system looks at actual employee habits."),
        ("Q2: How do we get employees to actually use the Prompt Library?",
         "Answer: By putting the prompts right inside their daily tools (like Microsoft Word or keyboard shortcuts). They don't have to open a new website or remember a password."),
        ("Q3: What is the biggest risk with legal AI?",
         "Answer: The computer sounding confident when it is wrong. That is why high-risk clauses (like liability or business ownership) MUST be reviewed by a human partner before anything is sent to a client."),
        ("Q4: Can we connect this to our real Pipedrive or HubSpot CRM today?",
         "Answer: Yes. The software we built has a button where you plug in your CRM link, and it automatically reads your data without needing custom programming for every client.")
    ]

    for q, a in simple_qa:
        q_box = [
            [Paragraph(f"<b>{q}</b>", ParagraphStyle('Q_Style', parent=body_style, fontName='Helvetica-Bold', textColor=PRIMARY))],
            [Paragraph(f"{a}", ParagraphStyle('A_Style', parent=body_style, textColor=SECONDARY))]
        ]
        q_table = Table(q_box, colWidths=[504])
        q_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), BG_LIGHT),
            ('BOX', (0, 0), (-1, -1), 0.5, BORDER_CLR),
            ('PADDING', (0, 0), (-1, -1), 5),
        ]))
        story.append(q_table)
        story.append(Spacer(1, 5))

    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Successfully generated simplified PDF: {filename}")

if __name__ == "__main__":
    build_pdf()
