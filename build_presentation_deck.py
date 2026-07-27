import sys
sys.path.append('/Users/ashokshah/Library/Python/3.9/lib/python/site-packages')

from reportlab.lib.pagesizes import letter, landscape
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, HRFlowable
)
from reportlab.pdfgen import canvas

# Page dimensions: Landscape Letter (792 x 612 points)
PAGE_W, PAGE_H = landscape(letter)

def draw_page_background(canvas_obj, doc):
    canvas_obj.saveState()
    page_num = doc.page
    
    # Slide 1 & Slide 8 use Dark Forest Green Background
    if page_num in [1, 8]:
        # Fill Dark Forest Green Background
        canvas_obj.setFillColor(colors.HexColor("#064E3B"))
        canvas_obj.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
        
        # Gold Top Accent Line
        canvas_obj.setFillColor(colors.HexColor("#F59E0B"))
        canvas_obj.rect(0, PAGE_H - 8, PAGE_W, 8, fill=1, stroke=0)
        
        # Header / Footer Labels
        canvas_obj.setFont("Helvetica-Bold", 10)
        canvas_obj.setFillColor(colors.HexColor("#A7F3D0"))
        canvas_obj.drawString(40, PAGE_H - 30, "TREELIFE VENTURES — FOUNDERS OFFICE AI ENABLER DECK")
        
        canvas_obj.setFont("Helvetica", 9)
        canvas_obj.setFillColor(colors.HexColor("#6EE7B7"))
        canvas_obj.drawString(40, 24, "Archit Shah — AI Implementation & Business Transformation")
        canvas_obj.drawRightString(PAGE_W - 40, 24, f"Slide {page_num} of 8")
    else:
        # Clean White Background with Top Forest Green Header Bar
        canvas_obj.setFillColor(colors.white)
        canvas_obj.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
        
        # Top Header Bar
        canvas_obj.setFillColor(colors.HexColor("#064E3B"))
        canvas_obj.rect(0, PAGE_H - 40, PAGE_W, 40, fill=1, stroke=0)
        
        canvas_obj.setFont("Helvetica-Bold", 11)
        canvas_obj.setFillColor(colors.white)
        canvas_obj.drawString(40, PAGE_H - 26, "TREELIFE AI ENABLER — STRATEGIC IMPLEMENTATION DECK")
        canvas_obj.drawRightString(PAGE_W - 40, PAGE_H - 26, "TASK A | TASK B | TASK D")

        # Footer Line
        canvas_obj.setStrokeColor(colors.HexColor("#A7F3D0"))
        canvas_obj.setLineWidth(1)
        canvas_obj.line(40, 36, PAGE_W - 40, 36)
        
        canvas_obj.setFont("Helvetica", 9)
        canvas_obj.setFillColor(colors.HexColor("#047857"))
        canvas_obj.drawString(40, 20, "Confidential — Prepared for Treelife Hiring Team")
        canvas_obj.drawRightString(PAGE_W - 40, 20, f"Slide {page_num} of 8")

    canvas_obj.restoreState()

def build_pdf_presentation(filename="Treelife_AI_Executive_Presentation_Archit_Shah.pdf"):
    doc = SimpleDocTemplate(
        filename,
        pagesize=landscape(letter),
        leftMargin=40,
        rightMargin=40,
        topMargin=54,
        bottomMargin=54
    )

    styles = getSampleStyleSheet()

    # Colors
    FOREST_DARK = colors.HexColor("#064E3B")
    FOREST_MAIN = colors.HexColor("#047857")
    FOREST_LIGHT = colors.HexColor("#ECFDF5")
    GOLD_ACCENT = colors.HexColor("#F59E0B")
    TEXT_DARK = colors.HexColor("#0F172A")
    BORDER_COLOR = colors.HexColor("#A7F3D0")

    # Typography Styles
    cover_title_style = ParagraphStyle(
        'CoverTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=22,
        leading=28,
        textColor=colors.white,
        spaceAfter=10
    )

    cover_subtitle_style = ParagraphStyle(
        'CoverSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=15,
        textColor=colors.HexColor("#A7F3D0"),
        spaceAfter=15
    )

    slide_title_style = ParagraphStyle(
        'SlideTitle',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=15,
        leading=19,
        textColor=FOREST_DARK,
        spaceAfter=8
    )

    card_header_style = ParagraphStyle(
        'CardHeader',
        parent=styles['Heading3'],
        fontName='Helvetica-Bold',
        fontSize=10.5,
        leading=13.5,
        textColor=FOREST_MAIN,
        spaceAfter=4
    )

    body_style = ParagraphStyle(
        'SlideBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=13,
        textColor=TEXT_DARK,
        spaceAfter=4
    )

    script_style = ParagraphStyle(
        'ScriptBody',
        parent=styles['Normal'],
        fontName='Helvetica-Oblique',
        fontSize=9,
        leading=13,
        textColor=FOREST_DARK,
        spaceAfter=6
    )

    story = []

    # =========================================================================
    # SLIDE 1: Title Cover (Dark Forest Green Theme)
    # =========================================================================
    story.append(Spacer(1, 30))
    story.append(Paragraph("TREELIFE AI ENABLER — ASSIGNMENT WALKTHROUGH", cover_subtitle_style))
    story.append(Paragraph("Bridging AI Automation with Real-World Legal & Business Operations", cover_title_style))
    story.append(HRFlowable(width="100%", thickness=2, color=GOLD_ACCENT, spaceAfter=20))

    meta_table_data = [
        [
            Paragraph("<font color='#A7F3D0'><b>Candidate:</b> Archit Shah</font>", body_style),
            Paragraph("<font color='#A7F3D0'><b>Role:</b> AI Enabler (Founders Office)</font>", body_style),
            Paragraph("<font color='#A7F3D0'><b>Location:</b> BKC, Mumbai</font>", body_style)
        ],
        [
            Paragraph("<font color='#A7F3D0'><b>Live App:</b> https://treelifeai.netlify.app/</font>", body_style),
            Paragraph("<font color='#A7F3D0'><b>GitHub:</b> architshahdigital/treelife-ai-semantic-translation-layer</font>", body_style),
            Paragraph("<font color='#A7F3D0'><b>Tasks:</b> A + B + D Complete</font>", body_style)
        ]
    ]
    meta_table = Table(meta_table_data, colWidths=[230, 250, 232])
    meta_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor("#022C22")),
        ('BOX', (0, 0), (-1, -1), 1, FOREST_MAIN),
        ('PADDING', (0, 0), (-1, -1), 10),
    ]))
    story.append(meta_table)
    story.append(PageBreak())

    # =========================================================================
    # SLIDE 2: Executive Overview (3 Core Pillars)
    # =========================================================================
    story.append(Paragraph("1. Executive Summary: The 3 Core Pillars", slide_title_style))
    story.append(Paragraph("An end-to-end framework solving real operational bottlenecks across Treelife's legal, financial, and compliance teams.", body_style))
    story.append(Spacer(1, 8))

    overview_cards = [
        [
            Paragraph("<b>Pillar 1: Task A</b><br/><font color='#047857'><b>The Company Recipe Book</b></font>", card_header_style),
            Paragraph("<b>Pillar 2: Task B</b><br/><font color='#047857'><b>The Smart Legal Assistant</b></font>", card_header_style),
            Paragraph("<b>Pillar 3: Task D</b><br/><font color='#047857'><b>The Smart Office Detective</b></font>", card_header_style)
        ],
        [
            Paragraph("• Standardized prompt library across 5 core verticals.<br/>"
                      "• 4-Stage governance lifecycle (`Draft` ──► `Partner Gate`).<br/>"
                      "• Prevents junior staff from using dangerous AI prompts.", body_style),
            Paragraph("• Redesigned contract drafting & review pipeline.<br/>"
                      "• Traffic light risk system (🟢 Green, 🟡 Yellow, 🔴 RED).<br/>"
                      "• <b>70% modeled reduction</b> (40 hrs ──► 12 hrs/wk).", body_style),
            Paragraph("• Working web application shipped & hosted on Netlify.<br/>"
                      "• Resolves messy hand-typed owner names & custom folders.<br/>"
                      "• Empirical root cause zero-result diagnosis.", body_style)
        ]
    ]
    overview_table = Table(overview_cards, colWidths=[237, 238, 237])
    overview_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (0, 0), FOREST_LIGHT),
        ('BACKGROUND', (1, 0), (1, 0), FOREST_LIGHT),
        ('BACKGROUND', (2, 0), (2, 0), FOREST_LIGHT),
        ('BOX', (0, 0), (0, 1), 1, BORDER_COLOR),
        ('BOX', (1, 0), (1, 1), 1, BORDER_COLOR),
        ('BOX', (2, 0), (2, 1), 1, BORDER_COLOR),
        ('PADDING', (0, 0), (-1, -1), 10),
    ]))
    story.append(overview_table)
    story.append(PageBreak())

    # =========================================================================
    # SLIDE 3: Task A — Prompt Library
    # =========================================================================
    story.append(Paragraph("2. Task A: Enterprise Prompt Library (\"The Recipe Book\")", slide_title_style))
    story.append(Paragraph("<b>Everyday Analogy:</b> <i>Think of the Prompt Library like a shared company recipe book. Instead of every employee guessing how to ask AI for help, we give them tested recipes. High-risk recipes carry a mandatory 'Partner Signature Required' stamp.</i>", script_style))
    story.append(Spacer(1, 6))

    ta_content = [
        [
            Paragraph("<b>4-Stage Approval Lifecycle</b>", card_header_style),
            Paragraph("<b>5 Production Prompts Delivered</b>", card_header_style)
        ],
        [
            Paragraph("<b>1. Draft:</b> Associate submits a new prompt concept.<br/>"
                      "<b>2. Staged:</b> SME Lead & AI Enabler benchmark variables.<br/>"
                      "<b>3. Verified:</b> Partner signs off; published to snippet tools.<br/>"
                      "<b>4. Deprecated:</b> Quarterly audits flag stale prompts.", body_style),
            Paragraph("1. <b>PRM-LEG-CON-001:</b> NDA Deviations & Risk Extractor<br/>"
                      "2. <b>PRM-LEG-TXN-002:</b> SSA Termsheet Compliance Checker<br/>"
                      "3. <b>PRM-LEG-CON-003:</b> SaaS MSA Liability & Indemnity Analyzer<br/>"
                      "4. <b>PRM-LEG-TXN-004:</b> IP Assignment & Founder Vesting Synthesizer<br/>"
                      "5. <b>PRM-LEG-CON-005:</b> Vendor SLA & Termination Penalty Synthesizer", body_style)
        ]
    ]
    ta_table = Table(ta_content, colWidths=[356, 356])
    ta_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), FOREST_LIGHT),
        ('BOX', (0, 0), (-1, -1), 1, BORDER_COLOR),
        ('GRID', (0, 0), (-1, -1), 0.5, BORDER_COLOR),
        ('PADDING', (0, 0), (-1, -1), 10),
    ]))
    story.append(ta_table)
    story.append(PageBreak())

    # =========================================================================
    # SLIDE 4: Task B — Legal Workflow Transformation
    # =========================================================================
    story.append(Paragraph("3. Task B: Legal Workflow Transformation (\"Traffic Light Review\")", slide_title_style))
    story.append(Paragraph("<b>Everyday Analogy:</b> <i>Lawyers spend 40% of their day reading 30-page contracts line by line. We created a traffic light system: 🟢 Green for safe boilerplate, 🟡 Yellow for minor edits, and 🔴 RED for dangerous clauses. Partners ONLY read RED items.</i>", script_style))
    story.append(Spacer(1, 6))

    tb_stack = [
        [Paragraph("<b>Pipeline Stage</b>", card_header_style), Paragraph("<b>Tool Stack Naming & Role</b>", card_header_style), Paragraph("<b>Operational Impact</b>", card_header_style)],
        [Paragraph("<b>Trigger / Intake</b>", body_style), Paragraph("Tally.so + Make.com", body_style), Paragraph("Converts client termsheets into structured JSON in 3 minutes.", body_style)],
        [Paragraph("<b>Auto-Drafting</b>", body_style), Paragraph("Qdrant Vector DB + MS Word", body_style), Paragraph("Merges JSON variables with vetted baseline clause vault.", body_style)],
        [Paragraph("<b>AI Redlining</b>", body_style), Paragraph("Harvey AI / Spellbook", body_style), Paragraph("Pre-screens counterparty edits in Word into Green/Yellow/Red risk tiers.", body_style)],
        [Paragraph("<b>Execution</b>", body_style), Paragraph("Digio.in e-Sign & Stamping", body_style), Paragraph("Auto-dispatches Aadhaar/PAN e-stamped copies compliant with Indian law.", body_style)]
    ]
    tb_table = Table(tb_stack, colWidths=[120, 200, 392])
    tb_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), FOREST_DARK),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
        ('BOX', (0, 0), (-1, -1), 1, BORDER_COLOR),
        ('GRID', (0, 0), (-1, -1), 0.5, BORDER_COLOR),
        ('PADDING', (0, 0), (-1, -1), 6),
    ]))
    story.append(tb_table)
    story.append(PageBreak())

    # =========================================================================
    # SLIDE 5: Task B — Risk Boundaries
    # =========================================================================
    story.append(Paragraph("4. Task B: What We NEVER Automate & Why (Legal Risk Boundaries)", slide_title_style))
    story.append(Paragraph("Crucial Rule: AI is an assistant, not a licensed attorney. High-risk commercial clauses MUST pass through Partner Gates.", body_style))
    story.append(Spacer(1, 6))

    boundaries_data = [
        [Paragraph("<b>Non-Automated Boundary</b>", card_header_style), Paragraph("<b>Why AI Cannot Handle It (Risk Exposure)</b>", card_header_style), Paragraph("<b>Mandatory Human Guardrail</b>", card_header_style)],
        [Paragraph("<b>1. Liability Caps & Indemnities</b>", body_style), Paragraph("AI cannot judge startup balance sheet capacity; uncapped liability risks liquidation.", body_style), Paragraph("Partner sign-off required for any cap > 1x contract value.", body_style)],
        [Paragraph("<b>2. IP & Moral Rights Waivers</b>", body_style), Paragraph("Sec 57 Copyright Act 1957 requires explicit moral rights waivers that AI misses.", body_style), Paragraph("Legal associate verifies founder & contractor IP rosters manually.", body_style)],
        [Paragraph("<b>3. Liquidation Preference</b>", body_style), Paragraph("Nuances between 1x Participating vs Non-Participating alter exit payout math.", body_style), Paragraph("Transaction Lead validates payout math model before SHA dispatch.", body_style)],
        [Paragraph("<b>4. Governing Law / Forum</b>", body_style), Paragraph("Shifting forum (India to UK/Delaware) alters tax, SIAC arbitration & enforceability.", body_style), Paragraph("Litigation Partner approval mandatory for non-Indian forums.", body_style)],
        [Paragraph("<b>5. Final Execution Sign-Off</b>", body_style), Paragraph("Professional negligence liability rests strictly on licensed human partners.", body_style), Paragraph("DocuSign/Digio audit gate: No doc sent without partner digital signature.", body_style)]
    ]
    b_table = Table(boundaries_data, colWidths=[160, 280, 272])
    b_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), FOREST_LIGHT),
        ('BOX', (0, 0), (-1, -1), 1, BORDER_COLOR),
        ('GRID', (0, 0), (-1, -1), 0.5, BORDER_COLOR),
        ('PADDING', (0, 0), (-1, -1), 5),
    ]))
    story.append(b_table)
    story.append(PageBreak())

    # =========================================================================
    # SLIDE 6: Task D — Smart Office Detective
    # =========================================================================
    story.append(Paragraph("5. Task D: Semantic Translation Engine (\"Smart Office Detective\")", slide_title_style))
    story.append(Paragraph("<b>Everyday Analogy:</b> <i>Imagine an empty filing cabinet because staff write deal owners on sticky notes ('Gari') and throw dead deals into a 'Dead Leads' box. Standard software looks in the empty cabinet and says '0 deals'. Our Smart Detective reads sticky notes, checks the Dead Leads box, and gives the exact right answer.</i>", script_style))
    story.append(Spacer(1, 6))

    td_cases = [
        [Paragraph("<b>SaaS Platform</b>", card_header_style), Paragraph("<b>Real-World Messy Behavior</b>", card_header_style), Paragraph("<b>Question & Verified Result</b>", card_header_style)],
        [Paragraph("<b>CRM (Pipedrive)</b>", body_style), Paragraph("Blank official owner ID; free-text 'assigned_to_text' column; custom 'Dead Leads' stage.", body_style), Paragraph("<i>'How many open deals does Garima own?'</i><br/><b>Result: 3 active deals</b> (Resolves Gari/Garima S., excludes dead leads).", body_style)],
        [Paragraph("<b>CRM (Pipedrive)</b>", body_style), Paragraph("User with zero active deals (all parked in dead/lost stages).", body_style), Paragraph("<i>'How many open deals does Rahul own?'</i><br/><b>Result: 0 deals + Root Cause Diagnosis</b> (Explains 3 exist but all are dead).", body_style)],
        [Paragraph("<b>Jira (Projects)</b>", body_style), Paragraph("Priority flag stuffed directly into title bracket tags ([URGENT]).", body_style), Paragraph("<i>'How many high priority tickets are assigned to Alex?'</i><br/><b>Result: 3 urgent tickets</b> (Parses title tags).", body_style)],
        [Paragraph("<b>Google Drive</b>", body_style), Paragraph("State encoded in folder hierarchy (/Active Contracts/ vs /Archive/).", body_style), Paragraph("<i>'Find active contracts modified by Garima'</i><br/><b>Result: 3 active PDFs</b> (Pulls active path).", body_style)]
    ]
    td_table = Table(td_cases, colWidths=[120, 280, 312])
    td_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), FOREST_LIGHT),
        ('BOX', (0, 0), (-1, -1), 1, BORDER_COLOR),
        ('GRID', (0, 0), (-1, -1), 0.5, BORDER_COLOR),
        ('PADDING', (0, 0), (-1, -1), 5),
    ]))
    story.append(td_table)
    story.append(PageBreak())

    # =========================================================================
    # SLIDE 7: System Design & Boundaries
    # =========================================================================
    story.append(Paragraph("6. Honest Engineering Positioning & Known Boundaries", slide_title_style))
    story.append(Paragraph("Senior Candidate Posture: Voluntarily highlighting technical trade-offs before being asked.", body_style))
    story.append(Spacer(1, 6))

    boundaries_eval = [
        [Paragraph("<b>System Element</b>", card_header_style), Paragraph("<b>Current Prototype Reality</b>", card_header_style), Paragraph("<b>Production Upgrade Path</b>", card_header_style)],
        [Paragraph("<b>Profiler Engine</b>", body_style), Paragraph("Field-name heuristics + seed vocabulary (dead, lost, archive) + string name distribution.", body_style), Paragraph("Hybrid pipeline combining local regex with zero-shot LLM classification for un-indexed stages.", body_style)],
        [Paragraph("<b>Trust Score</b>", body_style), Paragraph("Static confidence tiers per hypothesis (0.96 for semantic vs 0.35 for naive) to show rank.", body_style), Paragraph("Dynamic probabilistic formula weighting alias edit-distance, field confidence, and coverage.", body_style)],
        [Paragraph("<b>Alias Matching</b>", body_style), Paragraph("Prefix and substring containment (handles 'Gari' ──► 'Garima S.').", body_style), Paragraph("Levenshtein edit-distance + Ambiguity Prompting (system asks user when ambiguous).", body_style)],
        [Paragraph("<b>Live REST APIs</b>", body_style), Paragraph("Option A (JSON Paste) recommended for browser testing due to CORS & Bearer token rules.", body_style), Paragraph("Backend proxy server (Node.js / Lambda) handling OAuth tokens and CORS headers.", body_style)]
    ]
    eval_table = Table(boundaries_eval, colWidths=[140, 280, 292])
    eval_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), FOREST_LIGHT),
        ('BOX', (0, 0), (-1, -1), 1, BORDER_COLOR),
        ('GRID', (0, 0), (-1, -1), 0.5, BORDER_COLOR),
        ('PADDING', (0, 0), (-1, -1), 5),
    ]))
    story.append(eval_table)
    story.append(PageBreak())

    # =========================================================================
    # SLIDE 8: Closing & Live Demo Links
    # =========================================================================
    story.append(Spacer(1, 20))
    story.append(Paragraph("READY FOR LIVE DEMO & INTERVIEW WALKTHROUGH", cover_subtitle_style))
    story.append(Paragraph("Live Production Links & Submissions", cover_title_style))
    story.append(HRFlowable(width="100%", thickness=2, color=GOLD_ACCENT, spaceAfter=15))

    links_box_data = [
        [Paragraph("<font color='#FFFFFF'><b>🌐 Live Hosted Web Application:</b></font>", body_style)],
        [Paragraph("<font color='#F59E0B'><b>https://treelifeai.netlify.app/</b></font>", ParagraphStyle('L1', parent=body_style, fontSize=12, leading=16))],
        [Spacer(1, 8)],
        [Paragraph("<font color='#FFFFFF'><b>⚙️ GitHub Source Code Repository:</b></font>", body_style)],
        [Paragraph("<font color='#F59E0B'><b>https://github.com/architshahdigital/treelife-ai-semantic-translation-layer</b></font>", ParagraphStyle('L2', parent=body_style, fontSize=12, leading=16))],
        [Spacer(1, 8)],
        [Paragraph("<font color='#A7F3D0'>Candidate: Archit Shah | Role: AI Enabler, Founders Office | Treelife Ventures Services Pvt. Ltd.</font>", body_style)]
    ]
    links_table = Table(links_box_data, colWidths=[712])
    links_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor("#022C22")),
        ('BOX', (0, 0), (-1, -1), 1.5, GOLD_ACCENT),
        ('PADDING', (0, 0), (-1, -1), 10),
    ]))
    story.append(links_table)

    doc.build(story, onFirstPage=draw_page_background, onLaterPages=draw_page_background)
    print(f"Successfully generated presentation deck: {filename}")

if __name__ == "__main__":
    build_pdf_presentation()
