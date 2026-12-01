const decks = {
  communication: {
    name: "Effective Communication for Efficient Delivery in Public Service",
    shortName: "Communication",
    pdf: "Effective Communication for Efficient Service Delivery.pdf",
    slides: [
      {
        type: "cover", section: "01 · COMMUNICATION", duration: "1 MIN", title: "Effective Communication for Efficient Delivery in Public Service",
        note: "Welcome participants. Set a practical tone: this is a working session, not a lecture. Ask for a quick show of hands: who has had to clarify a confusing work message this month? Promise that we will practise usable techniques. One minute."
      },
      {
        type: "agenda", section: "TODAY’S ROUTE", duration: "1 MIN", title: "Our route for this hour",
        intro: "A practical session: understand the message, practise the skills, and leave with one next step.",
        items: [
          { title: "Start together", text: "Why communication matters in public service." },
          { title: "Make it clear", text: "A shared loop, plain language and the right channel." },
          { title: "Listen & respond", text: "Handle questions and difficult conversations with care." },
          { title: "Practise", text: "Role-play listening, clarification and a handover." },
          { title: "Commit", text: "Choose one action to use in your next conversation." }
        ],
        note: "Give a brief preview of the session sections. Point out that participants will practise communication situations rather than only hear about them. Keep this overview to one minute."
      },
      {
        type: "slideOutline", section: "CONTENTS OPTION · SLIDE-BY-SLIDE", duration: "1 MIN", title: "Every topic, one clear view",
        intro: "A detailed outline using the same topic labels as the slide navigation.",
        note: "This is an alternate contents-slide design for the presenter to compare with the grouped route. Briefly show that it lists the session topics in presentation order."
      },
      {
        type: "cards", section: "COMMUNICATION BASICS", duration: "2 MIN", title: "Communication is a two-way process.",
        intro: "A sender shares a message through a channel; the receiver interprets it, and feedback checks what was understood.",
        cards: [
          { label: "01 · SENDER", title: "Be clear about purpose", text: "Know what the other person needs to understand or do." },
          { label: "02 · MESSAGE", title: "Choose useful words", text: "Make the information accurate, relevant and easy to follow." },
          { label: "03 · RECEIVER", title: "Consider their context", text: "People interpret messages through what they know and need." },
          { label: "04 · FEEDBACK", title: "Check understanding", text: "Invite a question or summary; agree the next step." }
        ],
        takeaway: "Effective communication creates shared understanding so the right next action can follow.",
        note: "In two minutes, explain the sender-message-receiver-feedback loop. Ask participants which part most often gets skipped in busy offices. Emphasise that effective communication is measured by shared understanding, not simply by sending a message."
      },
      {
        type: "reflection", section: "SOFT START · PAIR SHARE", duration: "2 MIN", title: "Let’s start with a message that worked.",
        question: "Think of a message that helped you act with confidence. What made it clear?",
        invite: "Take 20 seconds to think. Share your example with a neighbour; we’ll hear one brief observation from the room.",
        example: "Your draft report is a solid start. Please verify the figures and share the revised copy by [agreed time]. I’m available to clarify the format, and I’ll confirm the next step after review.",
        note: "Read the sample message and ask what makes it reassuring. Then give participants 20 seconds to think, 60 seconds to share in pairs and 30 seconds to hear one observation. Adapt dates and channels to approved service standards; do not promise an outcome. Avoid names or confidential case details."
      },
      {
        type: "cards", section: "THE SERVICE CONNECTION", duration: "2 MIN", title: "Communication is part of the service—not decoration.",
        intro: "A useful message helps the next person take the right next step, with less delay and less avoidable rework.",
        cards: [
          { label: "01 · CITIZEN", title: "Know what to do", text: "A person understands the requirement, status, next step and where to get help." },
          { label: "02 · COLLEAGUE", title: "Pick up the work", text: "A colleague receives the facts, owner and deadline needed to continue the task." },
          { label: "03 · INSTITUTION", title: "Keep a clear record", text: "Accurate, appropriate records help preserve continuity and support accountability." }
        ],
        takeaway: "Our test: after hearing or reading this, can the other person take the correct next step?",
        note: "Invite one brief example of a message that caused rework or a missed step—without naming a colleague or disclosing a live case. Link it to the OHCSF's published emphasis on responsive, citizen-centred service. Distinguish the service principle from any agency-specific procedure."
      },
      {
        type: "flow", section: "A SHARED COMMUNICATION LOOP", duration: "4 MIN", title: "A message is complete when understanding is checked.",
        intro: "Use this four-part loop for requests, updates, handovers and public-facing explanations.",
        steps: [
          { label: "01 · PURPOSE", title: "Why now?", text: "State the outcome or decision needed." },
          { label: "02 · MESSAGE", title: "What matters?", text: "Share the key facts in plain, ordered language." },
          { label: "03 · CHECK", title: "What was heard?", text: "Invite a question, summary or confirmation." },
          { label: "04 · ACTION", title: "Who / when?", text: "Agree an owner, next step and time." }
        ],
        takeaway: "Sending is not the same as being understood. Build in a check-back.",
        note: "Walk the group through a familiar example such as a request for a missing document. Ask where the loop commonly breaks. Emphasise respectful confirmation rather than testing or embarrassing someone. Allow one or two contributions."
      },
      {
        type: "cards", section: "MAKE THE MESSAGE LAND", duration: "4 MIN", title: "A strong public-service message answers four questions.",
        intro: "Front-load the information people need. Put background after the action—not before it.",
        cards: [
          { label: "WHAT", title: "What is needed?", text: "Name the action, decision or information in a direct sentence." },
          { label: "WHY", title: "Why does it matter?", text: "Give a short reason connected to the service, rule or outcome." },
          { label: "WHO · WHEN", title: "Who acts by when?", text: "Name the responsible role and a realistic date or check-in." },
          { label: "NEXT", title: "What happens after?", text: "Explain the next step, contact route or safe escalation path." }
        ],
        takeaway: "Be courteous and specific. Do not promise an outcome or deadline you cannot authorise.",
        note: "Model the difference: 'Please deal with this urgently' versus 'Please confirm by 2 pm whether the file is complete; if a required item is missing, tell me which item and the approved next step.' Adapt dates and commitments to your office's authority and service standards."
      },
      {
        type: "flow", section: "LISTEN BEFORE YOU REPLY", duration: "4 MIN", title: "Listening is an active service skill.",
        intro: "Try a short HEAR routine when someone is frustrated, unclear or giving you a complex request.",
        steps: [
          { label: "H · HOLD", title: "Pause", text: "Give attention; avoid composing your rebuttal." },
          { label: "E · EXPLORE", title: "Ask", text: "Use one open question: “What is the main difficulty?”" },
          { label: "A · ACKNOWLEDGE", title: "Reflect", text: "Name the concern without agreeing to unverified facts." },
          { label: "R · RESPOND", title: "Clarify", text: "Explain what you can do, what you cannot, and the next step." }
        ],
        takeaway: "Acknowledge the experience; verify the facts; respond within your role.",
        note: "The HEAR acronym is a practice aid for this session, not a statutory formula. Demonstrate a neutral acknowledgement: 'I can hear that the delay is affecting your plans. Let me check the record and explain the options available.' Ask participants what made that response feel respectful."
      },
      {
        type: "practice", section: "PRACTICE 01 · LISTEN & CLARIFY", duration: "9 MIN", title: "Role-play: “I have been sent back twice.”",
        intro: "In groups of three: service user, front-desk officer and observer. Practise a calm, useful first response.",
        scenarioTitle: "The situation",
        scenario: "A person has visited twice about an application. They say the instructions were unclear and are now angry. The officer does not yet know whether the file is complete.",
        roles: [
          { title: "SERVICE USER", text: "Explain the impact. Ask what is happening and what you should do next." },
          { title: "OFFICER", text: "Use HEAR. Check what is known; avoid blame or an unsupported promise." },
          { title: "OBSERVER", text: "Note one clear question, one acknowledgement and a specific next step." }
        ],
        procedure: [
          "1 min · Triads: assign service user, officer and observer.",
          "4 min · Run two 2-minute scenes; swap user and officer.",
          "2 min · Observer gives one strength and one next step.",
          "2 min · Debrief: which phrase helped, and why?"
        ],
        note: "Set a respectful boundary: this is fictional; do not identify a real service user or disclose personal information. Allow 1 minute to form triads, 4 minutes for two 2-minute scenes (swap service user and officer), 2 minutes for observer feedback and 2 minutes for the group debrief. Keep feedback about helpful words and next steps, not performance."
      },
      {
        type: "cards", section: "WRITE FOR ACTION", duration: "4 MIN", title: "Plain language is precise—not simplistic.",
        intro: "A reader should not have to decode office shorthand to act correctly.",
        cards: [
          { label: "01 · LEAD", title: "Put the action first", text: "Open with the request or answer. Avoid a long preamble." },
          { label: "02 · SIMPLIFY", title: "Use familiar words", text: "Replace acronyms and jargon; explain a necessary technical term once." },
          { label: "03 · STRUCTURE", title: "One idea per paragraph", text: "Use short headings, steps and dates where they make the task easier." },
          { label: "04 · VERIFY", title: "Check tone and accuracy", text: "Read it as the recipient. Confirm facts, names, figures and attachments." }
        ],
        takeaway: "Short is not always clear. Keep the detail required for a correct and fair decision.",
        note: "Ask participants to rewrite a deliberately vague example aloud: 'Your submission is deficient; regularise same.' Possible clearer version: 'Please provide the signed page 3 by Friday. We need it to continue processing your request. If you cannot meet Friday, contact [approved channel] to discuss the next step.' Never invent a deadline or route."
      },
      {
        type: "flow", section: "CHOOSE THE CHANNEL", duration: "4 MIN", title: "Match the channel to urgency, sensitivity and record needs.",
        intro: "The fastest channel is not always the safest or most useful channel.",
        steps: [
          { label: "URGENT", title: "Speak / call", text: "Use a direct channel for time-critical coordination." },
          { label: "COMPLEX", title: "Discuss, then recap", text: "Resolve ambiguity together; record agreed actions." },
          { label: "FORMAL", title: "Use approved records", text: "Follow agency channels for decisions, approvals and case records." },
          { label: "SENSITIVE", title: "Protect information", text: "Use only authorised systems and share on a need-to-know basis." }
        ],
        takeaway: "Follow your agency's records, confidentiality, data-protection and escalation rules.",
        note: "This is general communication guidance, not a substitute for agency rules or an official records-retention schedule. Invite participants to name one kind of information that should not be sent through an unapproved personal account or public group."
      },
      {
        type: "cards", section: "WHEN THE CONVERSATION IS DIFFICULT", duration: "5 MIN", title: "Be calm, clear and bounded under pressure.",
        intro: "Respect the person. Explain the process. Do not trade fairness or accuracy for a quick exit.",
        cards: [
          { label: "01 · PAUSE", title: "Lower the pace", text: "Keep your voice measured. Give the person a moment to explain." },
          { label: "02 · SEPARATE", title: "Facts from assumptions", text: "Check the record; do not argue from a guess or repeat a rumour." },
          { label: "03 · BOUND", title: "State what is possible", text: "Explain your authority and the proper route for a decision or complaint." },
          { label: "04 · CLOSE", title: "Summarise the next step", text: "Confirm who will do what, by when, and how the person can follow up." }
        ],
        takeaway: "If safety, misconduct or a serious complaint is involved, follow the official reporting route.",
        note: "Ask: what changes when a person is angry? Draw out listening, neutral language and clear limits. Emphasise that staff should not disclose confidential information or promise an exception. Escalate threats, safeguarding concerns or complaints through the approved local process."
      },
      {
        type: "practice", section: "PRACTICE 02 · THE 30-SECOND HANDOVER", duration: "9 MIN", title: "Role-play: pass the work without passing the confusion.",
        intro: "Pairs practise a handover to a colleague in another unit. The listener must be able to repeat the next action.",
        scenarioTitle: "The situation",
        scenario: "A service request is delayed because one check is still pending. The person is waiting for an update. Your colleague is covering the case while you are away.",
        roles: [
          { title: "HANDING OVER", text: "State the purpose, verified status, pending check, owner and next update time." },
          { title: "RECEIVING", text: "Listen, then summarise the action, boundary and time back to your partner." },
          { title: "OBSERVER", text: "Check: no guess presented as fact; no confidential details beyond need-to-know." }
        ],
        procedure: [
          "1 min · Pair up; add an observer if available.",
          "2 min · A gives a 30-sec handover; B repeats the action.",
          "2 min · Swap roles and repeat.",
          "4 min · Compare omissions; agree owner, action and check-in."
        ],
        note: "Use only fictional facts. Participants must not share live personal data or case identifiers. Coach the handover to distinguish verified status from an assumption. If the owner or deadline is unknown, name who will confirm it and when. Debrief on completeness, not speed alone."
      },
      {
        type: "prompt", section: "TRY IT TOMORROW", duration: "4 MIN", title: "The 30-second briefing challenge",
        quote: "A request has arrived without a required attachment. Brief your supervisor: what is missing, why it matters, who will contact the applicant, and when will you update the file?",
        takeaway: "Use 30 seconds to prepare. Share with a partner. Listener: repeat the owner and next step.",
        note: "Give everyone 30 seconds to prepare individually, then ask pairs to deliver a short briefing and reflect back the owner and next step. Invite one volunteer response. Reinforce a neutral tone, verified facts and a specific action."
      },
      {
        type: "reflection", section: "REFLECT & COMMIT", duration: "3 MIN", title: "One thing I will do differently",
        question: "What is one thing you learned that you will use in your next work conversation?",
        invite: "Think for 20 seconds. Share with a neighbour or offer one short response to the room. Finish this sentence: “In my next message, I will…”",
        note: "Invite one or two voices; do not pressure anyone to speak. Repeat a few concrete commitments back to the group. Make the final link: communication can protect both dignity and continuity of service."
      },
      {
        type: "closing", section: "CLOSE · 1:10–2:10 PM", duration: "1 MIN", title: "Thank you.",
        quote: "The quality of a public service is often felt in the clarity of its next step.",
        note: "Thank participants and close on time. The Public Service Rules and local agency guidance remain authoritative for conduct, official communication and records. Plain-language examples here are practical facilitation tools, not replacements for approved forms or procedures."
      }
    ]
  },
  responsibility: {
    name: "Responsibility Management and Role Sharing for Effective Service Delivery in the Public Sector",
    shortName: "Responsibility & roles",
    pdf: "Responsibility Management and Role Sharing.pdf",
    slides: [
      {
        type: "cover", section: "02 · RESPONSIBILITY & ROLE SHARING", duration: "1 MIN", title: "Responsibility Management and Role Sharing for Effective Service Delivery in the Public Sector",
        note: "Welcome participants back. Frame this as a separate session that builds on communication but has its own focus: who owns each action, how colleagues coordinate and how work moves safely. Ask the room to think of one task that gets delayed when ownership is unclear."
      },
      {
        type: "agenda", section: "TODAY’S ROUTE", duration: "1 MIN", title: "Our route for this hour",
        intro: "We’ll map how work moves, clarify ownership, practise a handover and agree a team habit.",
        items: [
          { title: "Map the service", text: "See where requests, actions and handoffs can stall." },
          { title: "Clarify ownership", text: "Separate the task owner, contributors and authority." },
          { title: "Work responsibly", text: "Accountability, delegation and safe escalation." },
          { title: "Practise together", text: "Role-play an unowned file and a service huddle." },
          { title: "Agree & commit", text: "Choose a team habit and one personal next step." }
        ],
        note: "Preview the session in one minute. Emphasise that the practice uses fictional scenarios and actual role authority must always follow agency rules."
      },
      {
        type: "slideOutline", section: "CONTENTS OPTION · SLIDE-BY-SLIDE", duration: "1 MIN", title: "Every topic, one clear view",
        intro: "A detailed outline using the same topic labels as the slide navigation.",
        note: "This is an alternate contents-slide design for the presenter to compare with the grouped route. Briefly show that it lists the session topics in presentation order."
      },
      {
        type: "cards", section: "THE SERVICE CHAIN", duration: "3 MIN", title: "A service can stall at every handoff.",
        intro: "The citizen sees one service. Inside the organisation, several roles may contribute to it.",
        cards: [
          { label: "REQUEST", title: "Understand the need", text: "Capture what has been requested and what a complete response requires." },
          { label: "PROCESS", title: "Move the work", text: "Carry out the authorised check, decision or action within the right role." },
          { label: "HANDOFF", title: "Transfer with context", text: "Give the next owner the facts, status, due point and record location." },
          { label: "RESPONSE", title: "Close the loop", text: "Confirm the outcome or next update through the approved channel." }
        ],
        takeaway: "Every handoff should have a named receiving role and an agreed next step.",
        note: "Map a familiar generic service from request to response. Ask where work waits: unclear requirements, a missing approval, a queue, or an unacknowledged handoff. Do not assume one agency's workflow is universal. The role and process must be confirmed locally."
      },
      {
        type: "flow", section: "CLARIFY THE ROLES", duration: "5 MIN", title: "Before work starts, name four things.",
        intro: "Use this simple role check in a meeting, workplan or handover. Adapt it to your approved structure.",
        steps: [
          { label: "01 · OWNER", title: "Who is responsible?", text: "One role coordinates progress and follows the action through." },
          { label: "02 · AUTHORITY", title: "Who may approve?", text: "Identify the authorised decision-maker—do not assume." },
          { label: "03 · INPUT", title: "Who must contribute?", text: "Ask the right technical or affected colleagues at the right point." },
          { label: "04 · UPDATE", title: "Who needs to know?", text: "Share the status with relevant people through proper channels." }
        ],
        takeaway: "One clear owner does not mean one person does all the work.",
        note: "Explain the difference between doing the task, coordinating it, approving it and receiving an update. A local RACI chart may help where an organisation already uses one; do not present any model as a substitute for delegations or formal authority."
      },
      {
        type: "cards", section: "ACCOUNTABILITY WITHOUT BLAME", duration: "5 MIN", title: "Accountability is visible follow-through.",
        intro: "Make progress and blockers discussable early—without hiding mistakes or assigning blame before facts are known.",
        cards: [
          { label: "COMMIT", title: "Agree the output", text: "Define what done means, the owner and the agreed due point." },
          { label: "TRACK", title: "Show the status", text: "Use the approved record or tracker so work does not live in memory." },
          { label: "SIGNAL", title: "Raise a blocker early", text: "Name the obstacle, its impact and the decision or help needed." },
          { label: "LEARN", title: "Close the loop", text: "Confirm completion, record the result and improve the process." }
        ],
        takeaway: "Accountability is not blame. It is clear commitments, honest status and responsible action.",
        note: "Ask for examples of a useful blocker report. Model: 'The review is not complete because the source document is missing. I have requested it through the approved channel; if it is not received by Thursday, I need guidance on the authorised next step.'"
      },
      {
        type: "flow", section: "HANDOVERS THAT HOLD", duration: "5 MIN", title: "A safe handover carries the work—not just the file.",
        intro: "Use a short structure when duties shift, a colleague is absent or another unit takes over.",
        steps: [
          { label: "01 · STATUS", title: "What is verified?", text: "Separate confirmed facts from pending checks or assumptions." },
          { label: "02 · ACTION", title: "What is next?", text: "State the next task and who is taking it." },
          { label: "03 · TIME", title: "By when?", text: "Agree the due point or when to check progress." },
          { label: "04 · RECORD", title: "Where is it logged?", text: "Point to the approved system or case record." }
        ],
        takeaway: "Acknowledge receipt. Protect confidential information. Escalate any unclear authority.",
        note: "Show how a handover can be concise while still complete. Emphasise approved systems, need-to-know sharing and agency record rules. Never include a citizen's personal or sensitive information in an unapproved group chat."
      },
      {
        type: "practice", section: "PRACTICE 01 · THE UNOWNED FILE", duration: "9 MIN", title: "Role-play: the file that is “with another unit.”",
        intro: "In groups of three, agree a safe way to move the work forward—without assigning blame or inventing authority.",
        scenarioTitle: "The situation",
        scenario: "A routine request is waiting for a check from another unit. The applicant has asked for an update. No one is certain who should follow up or when.",
        roles: [
          { title: "UNIT A", text: "Explain what you completed, what is pending and what you need from the other unit." },
          { title: "UNIT B", text: "Clarify whether the check is yours; state what you can confirm and by when." },
          { title: "OBSERVER", text: "Listen for an owner, an agreed next step, a check-in time and a safe record." }
        ],
        procedure: [
          "1 min · Triads: assign Unit A, Unit B and observer.",
          "4 min · Agree the follow-up owner, action and check-in.",
          "2 min · Observer checks owner, timing and safe record.",
          "2 min · Debrief: when is formal guidance needed?"
        ],
        note: "Keep it fictional and process-neutral. Allow 1 minute to assign roles, 4 minutes to agree the handoff, 2 minutes for the observer checklist and 2 minutes for the debrief. Ask who will coordinate next and when they will check back. If formal ownership or authority is unclear, consult a supervisor or the approved procedure—do not improvise."
      },
      {
        type: "cards", section: "DELEGATE WITHIN BOUNDARIES", duration: "5 MIN", title: "Delegation shares work; it does not erase accountability.",
        intro: "A good assignment gives the colleague enough clarity and support to succeed.",
        cards: [
          { label: "OUTCOME", title: "Define the result", text: "Describe the expected output and the standard it must meet." },
          { label: "SCOPE", title: "Set the boundary", text: "Clarify what the person may do and what requires approval." },
          { label: "SUPPORT", title: "Make help available", text: "Share access, context, guidance and a route for questions." },
          { label: "CHECK-IN", title: "Agree a review point", text: "Set a proportionate check-in before the deadline or risk point." }
        ],
        takeaway: "Do not delegate a decision you are not authorised to make.",
        note: "Contrast delegation with simply passing on an unwanted task. The manager or assigning officer should make the scope and support clear, monitor appropriately and retain any accountability required by the rules. Always follow formal delegations and agency policy."
      },
      {
        type: "cards", section: "DECIDE, CONSULT OR ESCALATE?", duration: "5 MIN", title: "Knowing your boundary is a strength.",
        intro: "When a request falls outside your authority, make the next safe move visible.",
        cards: [
          { label: "ACT", title: "Within authority", text: "Take the approved step and record it as required." },
          { label: "CHECK", title: "Need a fact?", text: "Verify the record or ask the relevant technical colleague." },
          { label: "CONSULT", title: "Need judgement?", text: "Seek advice from the authorised supervisor or decision-maker." },
          { label: "ESCALATE", title: "Risk, conflict or exception?", text: "Use the formal route promptly; do not conceal or bypass controls." }
        ],
        takeaway: "Escalation is responsible when it is timely, factual and sent to the right authority.",
        note: "Discuss a neutral example: an incomplete request where the rule or exception is unclear. Ask what can be checked, what decision is outside the officer's remit and which formal route applies. Avoid suggesting that every issue must be escalated; use proportionate judgement within approved rules."
      },
      {
        type: "prompt", section: "SHARE THE LOAD FAIRLY", duration: "4 MIN", title: "“That is not my job” is a signal to clarify—not a service plan.",
        quote: "The task may not belong to you. The next step still needs an owner.",
        takeaway: "Name the right role, make a clean referral, confirm receipt and escalate persistent gaps through the proper line.",
        note: "Invite participants to identify the difference between healthy boundaries and refusing to help. Reinforce that staff should not take on unauthorised work; they can still help route it, identify the correct owner or flag a recurring workload/role gap."
      },
      {
        type: "practice", section: "PRACTICE 02 · SERVICE DELIVERY HUDDLE", duration: "9 MIN", title: "Role-play: three units, one service request.",
        intro: "A short huddle turns parallel effort into a coordinated, accountable plan.",
        scenarioTitle: "The situation",
        scenario: "A time-sensitive request needs a records check, a technical review and an authorised decision. A staff absence has changed who is available.",
        roles: [
          { title: "COORDINATOR", text: "State the outcome, name an owner and sequence the actions." },
          { title: "CONTRIBUTORS", text: "Offer what you can do, the time needed and any dependency." },
          { title: "AUTHORISED DECISION-MAKER", text: "Confirm what requires approval and how a blocker should be raised." }
        ],
        procedure: [
          "1 min · Assign coordinator, contributors and authorised approver.",
          "4 min · Sequence actions; state dependencies and blockers.",
          "2 min · Write owner, action, due point and record.",
          "2 min · Read back; flag unclear ownership or authority."
        ],
        note: "Use groups of three or four and a fictional case. Allow 1 minute to assign roles, 4 minutes for the huddle, 2 minutes to write the owner/action/due-point/record list and 2 minutes to read it back and debrief. Do not assume an absent colleague's authority has transferred; confirm the formal arrangement."
      },
      {
        type: "cards", section: "A TEAM AGREEMENT", duration: "3 MIN", title: "Leave the room with a small operating agreement.",
        intro: "Teams can reduce repeat delays by agreeing a few simple habits.",
        cards: [
          { label: "01", title: "Every task has an owner", text: "If work is reassigned, the new owner acknowledges the handover." },
          { label: "02", title: "Every blocker is surfaced", text: "Raise risks early with facts, impact and the help needed." },
          { label: "03", title: "Every meeting ends with actions", text: "Capture owner, due point and the approved place to track it." },
          { label: "04", title: "Every service loop is closed", text: "Confirm completion or explain the next update to the right person." }
        ],
        takeaway: "Pick one habit your team can try this week—within existing rules and systems.",
        note: "Ask pairs to choose one team habit to test over the next week. Keep it achievable and compatible with agency procedures. Encourage a quick review: did ownership become clearer, did handoffs improve, and what should be adjusted?"
      },
      {
        type: "reflection", section: "REFLECT & COMMIT", duration: "3 MIN", title: "One thing I learned about my role",
        question: "What is one thing you learned that will help work move more responsibly?",
        invite: "Think quietly. Share one point with a neighbour or the room. Complete: “When I hand work over, I will…”",
        note: "Invite one or two brief reflections. Reinforce the central lesson: shared service does not mean blurred responsibility. Thank the group for practising with care and for respecting the boundaries of real cases."
      },
      {
        type: "closing", section: "CLOSE · 2:10–3:10 PM", duration: "1 MIN", title: "Thank you.",
        quote: "When responsibility is clear, service keeps moving—and public trust moves with it.",
        note: "Thank participants and close at 3:10 pm. Refer any questions about actual delegations, conduct or case handling to the applicable Public Service Rules, agency procedures and authorised supervisors. The OECD source is a comparative framework, not Nigerian law."
      }
    ]
  }
};

const app = document.querySelector("#app");
const canvasViewport = document.querySelector("#canvas-viewport");
const slideShell = document.querySelector("#slide-shell");
const slidesElement = document.querySelector("#slides");
const topicStrip = document.querySelector("#topic-strip");
const countElement = document.querySelector("#slide-count");
const progressElement = document.querySelector("#progress");
const notesPanel = document.querySelector("#speaker-notes");
const notesText = document.querySelector("#notes-text");
const downloadLink = document.querySelector("#download-pdf");
const announce = document.querySelector("#announcer");
const mobileSlidesToggle = document.querySelector("#mobile-slides-toggle");
const printDeck = new URLSearchParams(location.search).get("print");
let activeDeck = decks[printDeck] ? printDeck : "communication";
let activeIndex = 0;

function updateCanvasScale() {
  if (window.matchMedia("(max-width: 700px)").matches) {
    slideShell.style.transform = "none";
    return;
  }
  closeMobileSlideMenu();
  const availableWidth = Math.max(0, canvasViewport.clientWidth - 24);
  const availableHeight = Math.max(0, canvasViewport.clientHeight - 24);
  const fitScale = Math.min(availableWidth / 1280, availableHeight / 720);
  slideShell.style.transform = `scale(${fitScale})`;
}

if ("ResizeObserver" in window) {
  new ResizeObserver(updateCanvasScale).observe(canvasViewport);
} else {
  window.addEventListener("resize", updateCanvasScale);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function slideNavigationLabel(slide) {
  return slide.section.replace(/^\d+\s*·\s*/, "");
}

function renderCards(cards) {
  return `<div class="content-grid">${cards.map(card => `
    <article class="content-card">
      <span class="card-label">${escapeHtml(card.label)}</span>
      <h2>${escapeHtml(card.title)}</h2>
      <p>${escapeHtml(card.text)}</p>
    </article>`).join("")}</div>`;
}

function renderBody(slide) {
  if (slide.type === "cover") {
    return `<div class="closing">
      <div>
        <h1>${escapeHtml(slide.title)}</h1>
        <p class="cover-presenter"><strong>Mr. Shamsudeen Aderoju</strong><br>Founder, Shamzbridge Consult</p>
        <p class="cover-event">${activeDeck === "communication" ? "1:10–2:10 pm" : "2:10–3:10 pm"}</p>
        <p class="cover-date">Tuesday, 1 December 2026</p>
      </div>
      <div class="cover-art" aria-hidden="true"><span>LISTEN</span><strong>${activeDeck === "communication" ? "CLARITY" : "OWNERSHIP"}</strong><span>${activeDeck === "communication" ? "RESPOND" : "HAND OVER"}</span></div>
    </div>`;
  }
  if (slide.type === "cards") {
    return `${renderCards(slide.cards)}${slide.takeaway ? `<p class="takeaway">${escapeHtml(slide.takeaway)}</p>` : ""}`;
  }
  if (slide.type === "agenda") {
    return `<div class="agenda-grid">${slide.items.map((item, index) => `
      <article class="agenda-item">
        <span>${String(index + 1).padStart(2, "0")}</span>
        <h2>${escapeHtml(item.title)}</h2>
        <p>${escapeHtml(item.text)}</p>
      </article>`).join("")}</div>`;
  }
  if (slide.type === "slideOutline") {
    const topics = decks[activeDeck].slides.filter(item =>
      item.type !== "cover" && item.type !== "agenda" && item.type !== "slideOutline"
    );
    return `<ol class="slide-outline" aria-label="Presentation contents">${topics.map((item, index) => `
      <li><span>${String(index + 1).padStart(2, "0")}</span><strong>${escapeHtml(slideNavigationLabel(item))}</strong></li>
    `).join("")}</ol>`;
  }
  if (slide.type === "flow") {
    return `<div class="flow">${slide.steps.map(step => `<article class="flow-item"><span>${escapeHtml(step.label)}</span><h2>${escapeHtml(step.title)}</h2><p>${escapeHtml(step.text)}</p></article>`).join("")}</div><p class="takeaway">${escapeHtml(slide.takeaway)}</p>`;
  }
  if (slide.type === "practice") {
    return `<div class="scenario">
      <article class="scenario-box"><h2>${escapeHtml(slide.scenarioTitle)}</h2><p>${escapeHtml(slide.scenario)}</p></article>
      <div class="role-list">${slide.roles.map(role => `<article class="role"><strong>${escapeHtml(role.title)}</strong><span>${escapeHtml(role.text)}</span></article>`).join("")}</div>
    </div><section class="exercise-instructions" aria-label="How to run the exercise"><strong>HOW TO RUN IT · 9 MIN</strong><ol>${slide.procedure.map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ol></section>`;
  }
  if (slide.type === "prompt") {
    return `<div class="prompt-box"><span class="prompt-mark" aria-hidden="true">“</span><blockquote>${escapeHtml(slide.quote)}</blockquote></div><p class="takeaway">${escapeHtml(slide.takeaway)}</p>`;
  }
  if (slide.type === "reflection") {
    const example = slide.example
      ? `<aside class="reflection-example" aria-label="Example message"><strong>MINISTRY EXAMPLE</strong><p>“${escapeHtml(slide.example)}”</p></aside>`
      : "";
    return `<div class="reflection"><h2 class="reflection-question">${escapeHtml(slide.question)}</h2><div class="reflection-panel"><div class="reflection-invite">${escapeHtml(slide.invite)}</div>${example}</div></div>`;
  }
  if (slide.type === "closing") {
    return `<div class="thank-you">
      <p class="thank-you-kicker">WITH THANKS</p>
      <h1>${escapeHtml(slide.title)}</h1>
      <blockquote>“${escapeHtml(slide.quote)}”</blockquote>
      <div class="presenter-signoff"><strong>Mr. Shamsudeen Aderoju</strong><span>Founder, Shamzbridge Consult</span></div>
    </div>`;
  }
  return "";
}

function closeMobileSlideMenu() {
  topicStrip.classList.remove("is-open");
  mobileSlidesToggle.setAttribute("aria-expanded", "false");
  mobileSlidesToggle.setAttribute("aria-label", "Show slide list");
}

function renderSlide(slide, index, total) {
  const isCover = slide.type === "cover";
  const heading = isCover || slide.type === "closing" ? "" : `<div class="slide-heading"><h1>${escapeHtml(slide.title)}</h1>${slide.intro ? `<p>${escapeHtml(slide.intro)}</p>` : ""}</div>`;
  return `<article class="slide ${activeDeck} ${slide.type === "cover" ? "cover-slide" : ""} ${slide.type === "closing" ? "closing-slide" : ""}" aria-label="Slide ${index + 1} of ${total}">
    <header class="slide-header"><p class="eyebrow">${escapeHtml(slide.section)}</p><span class="timing">${escapeHtml(slide.duration)}</span></header>
    <main class="slide-main">${heading}${renderBody(slide)}</main>
    <footer class="slide-footer"><span>${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}</span></footer>
  </article>`;
}

function renderDeck() {
  closeMobileSlideMenu();
  const deck = decks[activeDeck];
  app.dataset.deck = activeDeck;
  document.title = `${deck.shortName} | Public Service Delivery`;
  downloadLink.href = encodeURI(deck.pdf);
  downloadLink.download = deck.pdf;
  document.querySelectorAll(".presentation-tab").forEach(button => {
    if (button.dataset.deck === activeDeck) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  });
  topicStrip.innerHTML = deck.slides.map((slide, index) =>
    `<button class="topic-chip" type="button" data-index="${index}" aria-label="Go to slide ${index + 1}: ${escapeHtml(slide.section)}">${escapeHtml(slideNavigationLabel(slide))}</button>`
  ).join("");
  topicStrip.querySelectorAll(".topic-chip").forEach(button => button.addEventListener("click", () => {
    showSlide(Number(button.dataset.index));
    closeMobileSlideMenu();
    if (window.matchMedia("(max-width: 700px)").matches) mobileSlidesToggle.focus();
  }));

  if (printDeck === activeDeck) {
    slidesElement.innerHTML = deck.slides.map((slide, index) => renderSlide(slide, index, deck.slides.length)).join("");
    notesPanel.hidden = true;
    return;
  }
  showSlide(activeIndex);
}

function showSlide(index) {
  const deck = decks[activeDeck];
  activeIndex = Math.max(0, Math.min(index, deck.slides.length - 1));
  const slide = deck.slides[activeIndex];
  slidesElement.innerHTML = renderSlide(slide, activeIndex, deck.slides.length);
  countElement.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(deck.slides.length).padStart(2, "0")}`;
  progressElement.style.width = `${((activeIndex + 1) / deck.slides.length) * 100}%`;
  document.querySelector("#previous").disabled = activeIndex === 0;
  document.querySelector("#next").disabled = activeIndex === deck.slides.length - 1;
  topicStrip.querySelectorAll(".topic-chip").forEach((button, index) => {
    if (index === activeIndex) {
      button.setAttribute("aria-current", "true");
      button.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    } else button.removeAttribute("aria-current");
  });
  notesText.textContent = slide.note;
  announce.textContent = `Slide ${activeIndex + 1} of ${deck.slides.length}: ${slide.title}`;
}

document.querySelectorAll(".presentation-tab").forEach(button => button.addEventListener("click", () => {
  closeMobileSlideMenu();
  activeDeck = button.dataset.deck;
  activeIndex = 0;
  renderDeck();
}));
mobileSlidesToggle.addEventListener("click", () => {
  const expanded = mobileSlidesToggle.getAttribute("aria-expanded") !== "true";
  topicStrip.classList.toggle("is-open", expanded);
  mobileSlidesToggle.setAttribute("aria-expanded", String(expanded));
  mobileSlidesToggle.setAttribute("aria-label", expanded ? "Hide slide list" : "Show slide list");
});
document.querySelector("#previous").addEventListener("click", () => showSlide(activeIndex - 1));
document.querySelector("#next").addEventListener("click", () => showSlide(activeIndex + 1));
document.querySelector("#notes-toggle").addEventListener("click", () => {
  notesPanel.hidden = !notesPanel.hidden;
  document.querySelector("#notes-toggle").setAttribute("aria-expanded", String(!notesPanel.hidden));
});
document.querySelector("#notes-close").addEventListener("click", () => {
  notesPanel.hidden = true;
  document.querySelector("#notes-toggle").setAttribute("aria-expanded", "false");
});
document.querySelector("#fullscreen-button").addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.querySelector("#stage").requestFullscreen();
  } catch (error) {
    console.error("Could not change fullscreen mode.", error);
    document.querySelector("#fullscreen-button").setAttribute("aria-label", "Fullscreen is unavailable in this browser");
  }
});
document.addEventListener("fullscreenchange", () => {
  const button = document.querySelector("#fullscreen-button");
  const active = document.fullscreenElement === document.querySelector("#stage");
  button.textContent = active ? "×" : "⛶";
  button.setAttribute("aria-label", active ? "Exit fullscreen" : "Enter fullscreen");
  requestAnimationFrame(() => requestAnimationFrame(updateCanvasScale));
});
document.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey || printDeck === activeDeck) return;
  if (event.key === "Escape" && topicStrip.classList.contains("is-open")) {
    closeMobileSlideMenu();
    mobileSlidesToggle.focus();
  } else if (event.key === "ArrowRight" || event.key === " " || event.key === "PageDown") {
    event.preventDefault();
    showSlide(activeIndex + 1);
  } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
    event.preventDefault();
    showSlide(activeIndex - 1);
  } else if (event.key.toLowerCase() === "n") {
    document.querySelector("#notes-toggle").click();
  } else if (event.key.toLowerCase() === "f") {
    document.querySelector("#fullscreen-button").click();
  }
});
let touchStartX = 0;
document.querySelector("#stage").addEventListener("touchstart", event => { touchStartX = event.changedTouches[0].screenX; }, { passive: true });
document.querySelector("#stage").addEventListener("touchend", event => {
  const distance = event.changedTouches[0].screenX - touchStartX;
  if (Math.abs(distance) > 65) showSlide(activeIndex + (distance < 0 ? 1 : -1));
}, { passive: true });

if (printDeck === activeDeck) {
  document.body.classList.add("print-mode");
  renderDeck();
} else {
  renderDeck();
  updateCanvasScale();
}
