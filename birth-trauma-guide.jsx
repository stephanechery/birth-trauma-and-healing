import { useState, useEffect } from "react";

const C = {
  bg:"#0d090e", card:"rgba(200,170,190,0.04)", border:"rgba(200,170,190,0.08)",
  cream:"#EDE8EC", rose:"#B87898", mauve:"#9A7898", sage:"#7A9E8A",
  dusty:"#C4A8B8", slate:"#8898B8", gold:"#B89858", lavender:"#9888C0",
  warn:"#C86858", teal:"#6898A8",
  muted:"rgba(237,232,236,0.52)", faint:"rgba(237,232,236,0.28)",
};

// ─── DATA ─────────────────────────────────────────────────────────────────────

const traumaTypes = [
  { id:"emergency", label:"Emergency Situation", icon:"🚨", color:C.rose,
    clinical:"Emergency cesarean, shoulder dystocia, hemorrhage, NICU admission — medically high-stakes events.",
    emotional:"Terror, helplessness, loss of control. The body mobilizes for survival. Rational processing goes offline. Many parents describe feeling like they — or their baby — were dying.",
    diverge:"A clinical team may view the outcome as a success — 'everyone is healthy.' The parent may experience it as one of the most terrifying moments of their life. Both are true simultaneously.",
    key:"Trauma is not the event. Trauma is the nervous system's response to a perceived threat. A parent can experience PTSD after an 'uncomplicated' birth — and another parent may process an emergency birth without lasting trauma." },
  { id:"dismissed", label:"Dismissed or Unheard", icon:"🤐", color:C.mauve,
    clinical:"Birth may appear routine in the chart. Vitals normal. Baby healthy. No complications documented.",
    emotional:"The parent felt their pain was minimized, their questions dismissed, their body violated without consent, or their concerns ignored. They leave feeling invisible.",
    diverge:"The chart says: 'Vaginal delivery, no complications.' The parent experiences: 'Nobody listened to me. I felt like I didn't exist.' This mismatch is one of the most common and most invisible forms of birth trauma.",
    key:"Dismissal during birth creates lasting harm even when medical outcomes are good. 'But your baby is healthy' does not address or erase the experience of not being seen." },
  { id:"loss", label:"Loss of Control", icon:"🌀", color:C.slate,
    clinical:"Induction, augmentation, operative birth, interventions the parent didn't expect — all of which may be medically indicated.",
    emotional:"The parent had a birth vision that was completely overtaken by clinical events. They feel they had no agency, no voice, no choices. The birth 'happened to them' rather than 'with them.'",
    diverge:"The provider may feel they gave excellent, evidence-based care. The parent may feel they were never a participant in their own birth. Neither perception is wrong — but only one is the patient's lived experience.",
    key:"Loss of control during birth is a primary trauma driver — even when every clinical decision was appropriate. This is why communication, consent, and presence matter as much as outcomes." },
  { id:"unmet", label:"Unmet Expectations", icon:"💔", color:C.dusty,
    clinical:"Birth may have been medically unremarkable. All choices may have been made with consent.",
    emotional:"The parent had a deeply held vision of birth — unmedicated, peaceful, empowered — that did not materialize. They grieve the birth they imagined. They may feel shame about needing an epidural or having a cesarean.",
    diverge:"Clinically: a healthy birth. Emotionally: profound grief over a lost experience. This form of trauma is frequently minimized: 'At least you have a healthy baby.' That phrase, well-intentioned, often causes harm.",
    key:"Grief over an unmet birth vision is real and valid. It is not ingratitude. It is not weakness. It is the gap between what was imagined and what was lived." },
  { id:"past", label:"Prior Trauma Reactivated", icon:"🔄", color:C.lavender,
    clinical:"The birth itself may have been straightforward. No documented complications.",
    emotional:"The birth environment — involuntary positioning, being touched without consent, loss of control of one's body — reactivated prior trauma: sexual assault, medical trauma, childhood abuse, prior pregnancy loss.",
    diverge:"Providers may have no idea that their routine procedures are retraumatizing. The parent may not fully understand why they are responding so intensely. The clinical chart reflects none of this.",
    key:"Birth happens in the body. For many survivors of prior trauma, the birth environment can activate those earlier wounds with intensity. Trauma-informed care means never assuming a routine procedure is routine for this specific person." },
];

const traumaResponses = [
  { id:"reexperiencing", label:"Re-Experiencing", icon:"🔁", color:C.rose,
    desc:"The traumatic event intrudes into the present involuntarily — through flashbacks, nightmares, or vivid emotional re-living of birth moments.",
    examples:["Waking in the night feeling as if birth is happening again","Sudden vivid images of the operating room, bleeding, or emergency","Hearing a sound (monitor alarm, surgical tool) and immediately feeling the fear of birth","Feeling physical symptoms (racing heart, difficulty breathing) when remembering birth"],
    doula:"Create space for these experiences without minimizing them. Never say 'It was so long ago' or 'You should be past this.' The nervous system does not follow a calendar. Simply witnessing the person's experience is powerful." },
  { id:"avoidance", label:"Avoidance", icon:"🚪", color:C.mauve,
    desc:"The person actively or unconsciously avoids anything that reminds them of the traumatic birth — conversations, settings, images, or feelings.",
    examples:["Declining to discuss the birth, changing the subject immediately","Avoiding hospitals or medical settings postpartum","Resistance to discussing next pregnancy or future births","Not looking at birth photos or watching birth content"],
    doula:"Do not push clients to revisit their birth before they are ready. Follow their lead entirely. 'Whenever you want to talk about it, I'm here — and there is no pressure or timeline' is the right posture." },
  { id:"hypervigilance", label:"Hypervigilance & Arousal", icon:"⚡", color:C.slate,
    desc:"The nervous system remains in a state of alert after the trauma — scanning for danger, easily startled, unable to fully relax or feel safe.",
    examples:["Difficulty sleeping even when the baby sleeps","Constantly checking that the baby is breathing","Exaggerated startle response to normal sounds","Inability to leave the baby with anyone, extreme anxiety when away","Persistent sense that something else is about to go wrong"],
    doula:"Hypervigilance is the nervous system doing its job after a perceived near-miss. It is adaptive, not irrational. Name it gently: 'It makes sense that your body is still on high alert after everything you went through.'" },
  { id:"numbness", label:"Emotional Numbness", icon:"🌫️", color:C.dusty,
    desc:"The person feels disconnected, flat, or emotionally absent — a protective response of the nervous system when feelings are too overwhelming to process.",
    examples:["Feeling detached from their own birth experience — 'like it happened to someone else'","Difficulty feeling connected to the baby — 'I know I love them but I can't feel it'","Going through newborn care mechanically without emotional engagement","Feeling like a robot — performing tasks but not present"],
    doula:"Emotional numbness is a protective response, not a failure to love. Never interpret it as evidence that the parent doesn't care. Say: 'What you're describing — feeling distant — can happen when we've been through something overwhelming. It doesn't mean anything is wrong with you as a parent.'" },
  { id:"selfblame", label:"Shame & Self-Blame", icon:"💔", color:C.lavender,
    desc:"The person blames themselves for events during birth — for not advocating harder, for choosing the epidural, for 'allowing' the cesarean, for their body 'failing.'",
    examples:["'I should have been stronger'","'I let them do things I didn't want'","'My body failed me — it failed my baby'","'I was too scared to push harder'","'I gave up when I agreed to the cesarean'"],
    doula:"Self-blame is one of the most painful dimensions of birth trauma. Never collude with it or minimize it. Reflect it back with compassion: 'I hear how much you're holding. Can I offer a different view of what I saw?'" },
];

const somaticData = [
  { id:"fightflight", label:"Fight or Flight", icon:"⚡", color:C.rose,
    nervous:"The sympathetic nervous system activates. Adrenaline and cortisol flood the body. Heart rate increases. Breathing shallows. Muscles prepare for action.",
    birth:"During a terrifying birth moment, this is survival. The problem is when the nervous system cannot turn it off after the event is over.",
    postpartum:"Postpartum: hypervigilance, sleep disruption, racing heart when reminded of birth, anxiety that feels physical rather than cognitive, inability to settle.",
    trigger:"Hospital smells, monitor sounds, clinical white spaces, the smell of cleaning products, a nurse's uniform — these sensory cues can activate the fight/flight response long after birth." },
  { id:"freeze", label:"Freeze Response", icon:"🧊", color:C.slate,
    nervous:"When fight or flight seems impossible, the nervous system shifts to freeze — immobility, dissociation, reduced heart rate, emotional blunting.",
    birth:"During birth, this may look like compliance — going silent, going still, not reporting pain, not objecting to procedures. Providers may read this as consent. It is often the opposite.",
    postpartum:"Postpartum: emotional numbness, feeling disconnected from the body, difficulty feeling present during feeding or newborn care, sensation of watching oneself from outside.",
    trigger:"A provider approaching quickly, the sensation of being touched without warning, being placed in a supine position involuntarily — these can reactivate a freeze state." },
  { id:"shutdown", label:"Shutdown / Collapse", icon:"🌫️", color:C.mauve,
    nervous:"The deepest dorsal vagal response — the body 'plays dead' when overwhelmed. Profound stillness, dissociation, unresponsiveness to environment.",
    birth:"Seen in extreme trauma responses — the parent who recalls nothing of the birth, who dissociated through the entire experience, who has no emotional or physical memory of delivery.",
    postpartum:"Postpartum: profound fatigue beyond sleep deprivation, dissociative episodes, inability to remember birth events, feeling absent from daily life.",
    trigger:"This level of response indicates significant trauma. Gentle, predictable, low-sensory environments help. Unpredictability or urgency in tone can reactivate shutdown." },
  { id:"window", label:"Window of Tolerance", icon:"🪟", color:C.sage,
    nervous:"The regulated state where a person can process experiences without being overwhelmed or shut down. Optimal nervous system function.",
    birth:"Birth support aims to keep the birthing person within their window of tolerance — not so activated they can't think, not so shut down they can't respond.",
    postpartum:"Postpartum: recognizing when a client is within their window (calm, present, engaged) vs. outside it (overwhelmed or shut down) guides when to introduce birth story conversations.",
    trigger:"The doula's regulated nervous system actively co-regulates the client's. Calm, slow speech, predictable presence, and non-reactive responses all support the client staying within their window." },
];

const storyPhases = [
  { id:"why", label:"Why Stories Need Telling", icon:"💬", color:C.rose,
    content:"Narrative is how humans process experience. When we tell a story, we are not merely remembering — we are constructing meaning, integrating fragments, and moving experience from the body into language. Birth stories that go untold often stay stored as unprocessed sensation rather than integrated memory.",
    practical:["Many parents have never been asked 'How do you feel about how your birth went?'","The birth story may have been told many times in factual form — never in emotional form","The emotional story is the one that needs witnessing","Simply asking is often one of the most powerful things a doula can do"],
    phrase:"'When you're ready — if you ever want to talk about your birth, I'd really like to hear it. Not the medical facts — how you experienced it.'" },
  { id:"holding", label:"Holding Space", icon:"🤲", color:C.mauve,
    content:"Holding space means being present without agenda — without needing to fix, reframe, or resolve. The doula's job is not to make the parent feel better. It is to make the parent feel heard. These are profoundly different.",
    practical:["Silence is a holding tool — not a gap to fill","Nodding, breathing, sustained eye contact communicate presence","Resist the urge to say 'but' — 'but your baby is healthy,' 'but you were so strong'","Ask questions that open rather than close: 'What was that like for you?'"],
    phrase:"'I hear you. What happened to you mattered. You don't have to put a frame on it.'" },
  { id:"vs-therapy", label:"Support vs. Therapy", icon:"⚖️", color:C.slate,
    content:"Doula birth story support is not therapy. The difference matters — not to limit the doula, but to protect the client. Therapy involves clinical assessment, treatment planning, and evidence-based trauma processing. Doula support involves compassionate listening, validation, and creating the conditions where the client can decide if they need more.",
    practical:["Doulas witness and validate — they do not process or treat","If a client goes to a very dark place emotionally: be present, then gently introduce the idea of additional support","The doula session is not a therapy session — but it may be where the client first realizes they need one","Never offer interpretations: 'I think what's really happening is...' This is clinical territory."],
    phrase:"'What you're sharing sounds really significant. Have you ever had the chance to talk through this with someone who specializes in birth experiences?'" },
  { id:"phrases", label:"Language That Helps", icon:"🗣️", color:C.sage,
    content:"Words matter profoundly in trauma support. The right phrase can open a door. The wrong one can close the room entirely.",
    practical:[
      "✓ 'Tell me more about that.'",
      "✓ 'That sounds incredibly hard.'",
      "✓ 'Your feelings about this are completely valid.'",
      "✓ 'I believe you. What you experienced was real.'",
      "✗ 'At least your baby is healthy.'",
      "✗ 'You should be proud — you were so strong.'",
      "✗ 'Try to focus on the positive.'",
      "✗ 'I'm sure they didn't mean it that way.'",
    ],
    phrase:"Avoid reframing. Avoid silver linings. Avoid reassurance that requires the client to minimize their experience in order to accept it." },
];

const referralSigns = [
  { id:"functional", label:"Impaired Daily Functioning", icon:"⚠️", color:C.warn,
    signs:["Unable to care for themselves or their baby beyond the earliest days","Not eating, leaving the bed, or engaging with the household for days at a time","Inability to be alone with the baby due to intrusive thoughts","Relationships with partner, family, or baby severely affected"],
    respond:"'I'm noticing some things that concern me and that I think deserve more support than I can offer. Would you be open to talking about it?'" },
  { id:"ptsd", label:"PTSD Indicators", icon:"🔁", color:C.rose,
    signs:["Flashbacks or nightmares about birth that persist beyond 4–6 weeks","Intense distress when reminded of the birth","Active avoidance of birth-related conversations, settings, or people","Persistent hypervigilance that does not diminish over time"],
    respond:"'What you're describing — the flashbacks, the way your body reacts — these are signs that your nervous system is still responding to the birth as if it's happening. There are people who specialize in exactly this.'" },
  { id:"selfharm", label:"Self-Harm or Hopelessness", icon:"🚨", color:C.warn,
    signs:["Expressions of hopelessness or feeling like a burden","Statements about wishing they hadn't survived the birth","Thoughts of harming themselves","Feeling disconnected from life to the point of not caring what happens"],
    respond:"IMMEDIATE REFERRAL. 'What you're sharing tells me you need support right now — not in a few days. I want to help you get that support today. Can we reach out to your provider together right now?'" },
  { id:"bonding", label:"Severe Bonding Disruption", icon:"💔", color:C.mauve,
    signs:["Feeling completely disconnected from the baby beyond the first two weeks","Reporting no love or feeling toward the baby","Intense fear of the baby or fear of being alone with them","Active rejection or avoidance of the baby"],
    respond:"Name it with compassion and without judgment: 'It can feel impossible to say this out loud — but what you're describing is something therapists who work with new parents see and know how to help with. You haven't failed. This is something you can get support for.'" },
];

const secondaryTrauma = [
  { id:"what", label:"What Secondary Trauma Is", icon:"🌊", color:C.rose,
    desc:"Secondary traumatic stress (STS) — also called compassion fatigue or vicarious trauma — occurs when a birth worker absorbs the traumatic content of clients' experiences to the point that it affects their own nervous system, worldview, and wellbeing.",
    signs:["Intrusive thoughts about a client's birth event","Difficulty separating from clients' emotional experiences","Dreading certain types of births or clients","Feeling helpless or hopeless after difficult births","Nightmares about births you attended"],
    key:"Secondary trauma is not weakness. It is the occupational risk of open-hearted work. The doulas most at risk are often the most empathetic." },
  { id:"compassion", label:"Compassion Fatigue", icon:"🕯️", color:C.mauve,
    desc:"Compassion fatigue is the gradual erosion of the capacity to care — a slow accumulation of emotional weight that makes it increasingly difficult to show up fully for clients.",
    signs:["Feeling detached or going through the motions during births","Declining sense of meaning or purpose in birth work","Cynicism about clients, hospitals, or the profession","Physical exhaustion that rest doesn't fully address","Emotional numbness after births you would normally feel deeply"],
    key:"Compassion fatigue is not burnout alone — it is specifically about the cost of caring. It builds slowly and is often invisible until it is significant." },
  { id:"absorption", label:"Empathy vs. Absorption", icon:"🪞", color:C.slate,
    desc:"Empathy means feeling WITH someone — staying connected to your own regulated emotional center while extending care. Absorption means the boundary between you and the client dissolves — their pain becomes your pain without the container of your own self.",
    signs:["Crying more during or after births than the clients themselves","Feeling unable to 'leave' births emotionally even hours or days later","Personal relationships affected by what you witness in work","Difficulty recovering between births regardless of the time gap"],
    key:"The goal is not emotional distance — it is emotional groundedness. A regulated nervous system is the most powerful support tool a birth worker has. You cannot pour from an empty vessel." },
  { id:"care", label:"Caring for Yourself", icon:"🌿", color:C.sage,
    desc:"Birth worker self-care is not a luxury — it is clinical infrastructure. A doula who is in secondary trauma cannot provide trauma-informed care to clients.",
    practices:["Regular debrief with a supervisor, mentor, or peer group after difficult births","Personal therapy — ideally with someone familiar with birth work","Clear rituals for leaving work at work: a physical transition practice after difficult births","Knowing your own triggers and processing them proactively","Community with other birth workers who understand the emotional landscape","Honest assessment of your caseload — capacity has limits, and limits are not failures"],
    key:"Seek support before you are in crisis. The prevention of compassion fatigue is far easier than the recovery from it." },
];

const commCards = [
  { helps:"'That sounds incredibly hard — I'm so sorry that happened.'", harms:"'At least your baby is healthy.'", why:"'At least' erases the emotional experience to reassure the listener, not the speaker." },
  { helps:"'You're allowed to feel exactly what you're feeling.'", harms:"'You should be grateful — so many people don't get to bring their baby home.'", why:"Comparative suffering does not reduce pain. It adds shame." },
  { helps:"'I believe you. What you experienced was real and it mattered.'", harms:"'I'm sure the doctors were doing their best.'", why:"Defending the care team in this moment makes the client defend their own experience." },
  { helps:"'Tell me more about that moment — what was it like?'", harms:"'Try to focus on the positive parts of your birth.'", why:"'The positive parts' often feel inaccessible when unprocessed trauma is present. This asks the client to bypass their experience." },
  { helps:"'There's no right way to feel about this. This is your experience.'", harms:"'You were so strong — you should be proud of yourself.'", why:"Strength framing can make a person feel unseen in their grief. 'I didn't feel strong. I felt terrified.'" },
  { helps:"'Whenever you're ready to talk about it, I'm here — and there's no pressure at all.'", harms:"'You need to process this before it gets worse.'", why:"Urgency about processing can retraumatize. The client needs to control the pace." },
];

const branchScenarios = [
  { id:"crying", title:"Client Cries While Retelling Birth Story", icon:"😢", color:C.rose,
    setup:"During a Week 3 postpartum visit, your client begins retelling her birth story. She starts to cry and then apologizes: 'I'm sorry — I don't know why I keep crying about this. The baby is fine.'",
    choices:[
      { text:"'Don't apologize — you've been through a lot. Let's focus on how things are going now with the baby.'", outcome:"partial", feedback:"The validation is good but redirecting to the baby communicates that you're more comfortable with the practical than the emotional. She needs someone to stay in the feeling with her, not shift away from it." },
      { text:"'Please don't apologize. What you went through deserves exactly this response. Can you tell me more?'", outcome:"correct", feedback:"This is the right response. You've removed the shame of crying, validated the emotional response as proportionate, and opened the door further. You're communicating: your experience matters and I'm not in a hurry to move past it." },
      { text:"'I think you might be experiencing postpartum depression — that level of emotion this long after birth is something to mention to your provider.'", outcome:"wrong", feedback:"Crying while retelling a difficult birth story is not a PPD symptom — it is a normal grief response. Pathologizing it immediately could shame the client and shut down the conversation." },
      { text:"'The baby IS fine — try to hold onto that. Your birth was hard but it's over now.'", outcome:"wrong", feedback:"'It's over now' is clinically inaccurate for trauma — the nervous system doesn't end trauma by the calendar. And using the baby's health to redirect her feelings is a classic form of invalidation." },
    ]},
  { id:"anger", title:"Client Expresses Anger Toward Medical Team", icon:"😠", color:C.mauve,
    setup:"At a 6-week postpartum visit, your client says: 'I am so angry at my OB. She ignored everything in my birth plan and did whatever she wanted. I feel like my birth was stolen from me.'",
    choices:[
      { text:"'I totally understand — providers really don't respect birth plans enough. She sounds terrible.'", outcome:"wrong", feedback:"Amplifying anger at the provider feels validating in the moment but can deepen resentment and create clinical conflict that may harm the client's ongoing care relationship. Stay present with her experience — not the provider judgment." },
      { text:"'I'm sure your OB had good clinical reasons for her decisions.'", outcome:"wrong", feedback:"Defending the OB at this moment erases the client's experience and positions you as the medical team's advocate rather than hers. This breaks trust." },
      { text:"'That feeling of having your birth taken from you — that's real. Can you tell me more about what happened?'", outcome:"correct", feedback:"You've named the core of her experience (loss), validated it as real, and opened the door to more without taking sides. This keeps you in the support role and gives her space to be heard." },
      { text:"'Have you thought about filing a formal complaint? You might want to document what happened.'", outcome:"partial", feedback:"Documentation is a legitimate option eventually — but introducing it now bypasses the emotional processing she needs first. Stay present with the experience before moving to action." },
    ]},
  { id:"avoidance", title:"Client Avoids Discussing the Birth", icon:"🚪", color:C.slate,
    setup:"During a home visit, you gently ask how your client is feeling about her birth experience. She immediately says 'I'd rather not talk about it' and changes the subject to feeding schedules.",
    choices:[
      { text:"'I completely respect that. Let's talk feeding. Whenever you're ready to discuss the birth — or never — that's completely up to you.'", outcome:"correct", feedback:"Perfect. You honored her boundary immediately and completely while leaving a door open without pressure. Avoidance is a trauma response — respecting it is trauma-informed practice. Forcing the conversation would cause harm." },
      { text:"'I understand, but I think talking about it would really help you process it.'", outcome:"wrong", feedback:"'I think you should' violates the client's autonomy and timeline. Trauma processing cannot be prescribed. Telling someone avoidance is harmful while they are using avoidance as a coping tool creates shame without safety." },
      { text:"'Are you sure? I'm a safe person to talk to — it really helps to get these things out.'", outcome:"wrong", feedback:"This applies gentle pressure that still communicates: your choice to not talk is wrong. Even when framed as safety, pushing past a stated boundary is not trauma-informed." },
      { text:"'Okay — but I'll check in one more time next visit, just to give you a chance.'", outcome:"partial", feedback:"Scheduling a follow-up check-in can be done gently and in service of the client — but flagging it now as a plan may feel like a gentle countdown to a conversation she's not ready for. Better to simply hold space over time." },
    ]},
  { id:"partner", title:"Partner Expresses Concern About Emotional State", icon:"👫", color:C.dusty,
    setup:"The client's partner takes you aside during a visit: 'I'm really worried about her. She barely sleeps, she won't talk about the birth, and she cried for two hours yesterday. I don't know what to do.'",
    choices:[
      { text:"'What you're describing sounds concerning — beyond what I can address. I'd encourage you to reach out to her provider today and tell them specifically what you told me.'", outcome:"correct", feedback:"You've validated the partner's concern, normalized seeking clinical support, and given them a concrete actionable step. You stayed in scope while supporting both members of the family." },
      { text:"'I think she's fine — this is normal new parent stuff. Give her time.'", outcome:"wrong", feedback:"Persistent sleep disruption, avoidance, and extended crying episodes 6+ weeks postpartum are clinical signals, not typical adjustment. Reassuring the partner out of the concern could delay needed evaluation." },
      { text:"'I'll talk to her about it during my next visit and let you know what I find out.'", outcome:"partial", feedback:"Your instinct to address it is right, but sharing what you discuss with the client with her partner — without her knowledge and consent — is a privacy and trust issue. Support both of them, but separately and with transparency." },
      { text:"'She's probably just processing — birth is a big event. Try to give her space and be patient.'", outcome:"wrong", feedback:"'Give her space' is sometimes right — but not when the partner is describing a pattern that has clinical significance. The concern needs to be escalated, not softened." },
    ]},
  { id:"disconnect", title:"Client Describes Disconnection from Baby", icon:"💔", color:C.lavender,
    setup:"During a Week 4 visit, your client says quietly: 'Can I tell you something I've never told anyone? I don't feel connected to my baby. I take care of her, but I feel nothing. I feel like a babysitter.'",
    choices:[
      { text:"'Thank you for trusting me with that. What you're describing is something many parents experience — and it has a name and it's treatable. This is not about how much you love her. Can we talk about getting you some support?'", outcome:"correct", feedback:"This response does everything right: thanks her for her courage, normalizes without minimizing, removes the shame, reframes it as treatable rather than permanent, and moves toward support. This is the model." },
      { text:"'Of course you love her — you're here and taking care of her. That IS love.'", outcome:"partial", feedback:"The intention is good but it bypasses what she said — that she feels nothing. Reframing her actions as love may feel invalidating when she's reaching out about emotional numbness. Stay with what she said first." },
      { text:"'That's really concerning — I think you might have postpartum depression.'", outcome:"wrong", feedback:"Doulas do not diagnose. And while bonding disruption can accompany PPD, naming a diagnosis can feel alarming and may shut down the conversation. Instead: normalize, destigmatize, and refer." },
      { text:"'This is completely normal — the bond builds over time. Give it a few more weeks.'", outcome:"wrong", feedback:"Emotional disconnection at Week 4 that is significant enough to feel like being 'a babysitter' warrants professional evaluation, not patience. 'Give it time' can delay care that meaningfully helps." },
    ]},
];

const healingPaths = [
  { id:"therapy", label:"Trauma-Informed Therapy", icon:"🧠", color:C.rose,
    desc:"Therapy approaches specifically designed to process traumatic memory without retraumatization.",
    modalities:["EMDR (Eye Movement Desensitization and Reprocessing) — evidence-based for birth trauma PTSD","Somatic Experiencing — body-based trauma processing that works with the nervous system's own healing capacity","CBT (Cognitive Behavioral Therapy) adapted for trauma — restructuring trauma-related thought patterns","Narrative therapy — placing the birth story in a larger context of identity and meaning"],
    access:"Postpartum Support International (PSI) — postpartum.net — provides a national provider directory of perinatal mental health specialists." },
  { id:"somatic", label:"Somatic Healing", icon:"🌿", color:C.sage,
    desc:"Body-based healing approaches that recognize trauma is stored somatically, not just cognitively.",
    modalities:["Somatic Experiencing (Levine) — working with physical sensations to complete interrupted survival responses","Yoga for trauma survivors — specifically trauma-sensitive yoga, not general yoga","Breath work — regulated, paced breathing to calm the nervous system","Body mapping — exploring where trauma sensations live in the body with a trained guide"],
    access:"Trauma Center Trauma-Sensitive Yoga (TCTSY) is a specific evidence-based approach for complex trauma available through trained facilitators." },
  { id:"peer", label:"Peer Support & Community", icon:"👥", color:C.teal,
    desc:"Connection with others who have shared birth trauma experiences. The most powerful antidote to the isolation that trauma creates.",
    modalities:["Birth Trauma Association support groups (birthtraumaassociation.org.uk)","Postpartum Support International peer groups (postpartum.net)","The Birth Trauma Association — UK-based, online support available globally","Online communities: specific Facebook groups for birth trauma survivors","Local peer support groups through hospitals and birth centers"],
    access:"PSI Peer Mentor program connects postpartum families with trained peer supporters who have lived experience." },
  { id:"integration", label:"Birth Story Integration", icon:"📖", color:C.mauve,
    desc:"Structured approaches to revisiting and making meaning of the birth experience — not to change it, but to integrate it.",
    modalities:["Birth story work with a trained perinatal therapist or certified birth story listener","Writing practices — structured journaling around birth events with prompts","Talking circles — facilitated group birth story sharing","Letter writing to the care team, to the baby, to the pre-birth self","Ritual and ceremony to mark the birth experience — naming, releasing"],
    access:"Birthing From Within and other birth-focused organizations offer trained birth story processing facilitators." },
];

const quizzes = [
  { q:"Birth trauma is best defined as:", options:["Any birth that involves a medical emergency","A birth that required clinical intervention beyond what was planned","A birth experience that the individual perceived as overwhelming, dangerous, or violating — regardless of clinical outcome","Only births involving direct physical injury"], correct:2, exp:"Birth trauma is defined by the individual's subjective experience — not by clinical classification. A medically 'normal' birth can be deeply traumatic, and a medically complex birth can be processed without lasting trauma. The nervous system responds to perceived threat, not documented complication." },
  { q:"A client says 'I don't know why I keep crying about it — the baby is fine.' The best doula response is:", options:["'You're right — the baby is healthy, that's what matters most'","'Please don't apologize — what you went through deserves exactly this response'","'It sounds like you might be experiencing postpartum depression'","'Try to focus on the positive parts of your birth experience'"], correct:1, exp:"Removing the shame of grief is the first and most important step. The client is self-censoring her own legitimate emotional response. Validating it as proportionate — without redirecting to the baby's health — creates the safety needed for genuine processing." },
  { q:"A client tells you she doesn't want to talk about her birth. You should:", options:["Gently push — processing is important for healing","Schedule a specific time to revisit it next visit","Respect the boundary completely and leave the door open without pressure","Explain that avoidance can make trauma worse"], correct:2, exp:"Avoidance is a trauma response, not a problem to solve. Forcing or pressuring a client to process their birth before they are ready can retraumatize. The trauma-informed approach is to honor the boundary completely while communicating continued availability." },
  { q:"Secondary traumatic stress in birth workers is best described as:", options:["Burnout from working too many hours","The emotional and physiological impact of absorbing clients' traumatic experiences","Disagreement with a client's birth choices","Normal fatigue after long births"], correct:1, exp:"Secondary traumatic stress occurs when a birth worker's nervous system absorbs the traumatic content of clients' experiences — resulting in symptoms similar to direct trauma exposure: intrusive thoughts, hypervigilance, emotional numbing, and compassion fatigue." },
  { q:"When a client at Week 4 describes feeling completely emotionally disconnected from her baby, a doula should:", options:["Reassure her this is completely normal and will pass with time","Tell her she likely has postpartum depression","Validate the experience, normalize it, and introduce the idea of professional support","Recommend she spend more skin-to-skin time with the baby"], correct:2, exp:"Significant bonding disruption at Week 4 warrants professional evaluation. Reassuring without referring can delay helpful care. Doulas don't diagnose — but they recognize when clinical support is needed and make warm referrals without shame." },
  { q:"The difference between empathy and emotional absorption is:", options:["Empathy is unprofessional; absorption is appropriate","Empathy means feeling with someone while remaining grounded in your own center; absorption means losing the boundary between you and the client","Empathy is for therapists; doulas should remain emotionally neutral","There is no meaningful difference"], correct:1, exp:"Empathy — feeling with the client from a regulated emotional center — is the doula's primary tool. Absorption — when the client's pain becomes the doula's pain without a container — is a risk factor for secondary trauma and reduces the doula's effectiveness." },
];

const myths = [
  { m:"A traumatic birth means something went medically wrong", f:"Birth trauma is defined by the person's experience of fear, loss of control, or violation — not by clinical outcomes. A medically textbook birth can be deeply traumatic. A medically complex birth can be processed without lasting trauma.", id:"m1" },
  { m:"If the baby is healthy, the mother should be grateful and not traumatized", f:"'At least the baby is healthy' is one of the most harmful phrases in postpartum care. The mother is a full patient with her own experience. Maternal wellbeing is not secondary to neonatal outcome.", id:"m2" },
  { m:"Birth trauma only affects people who experienced obstetric violence", f:"Trauma can arise from loss of control, unmet expectations, prior trauma reactivation, overwhelming fear, or the gap between what was expected and what happened — even in the absence of any misconduct.", id:"m3" },
  { m:"Talking about the birth will make it worse", f:"Unsupported avoidance can prolong trauma. But talking about birth with an untrained listener who redirects, minimizes, or reframes can also cause harm. The quality of the witnessing matters as much as the talking.", id:"m4" },
  { m:"Doulas can cause harm by listening to birth trauma stories", f:"Compassionate, non-directive witnessing is consistently associated with better trauma outcomes. The harm comes from listening that interprets, minimizes, redirects, or crosses into clinical territory — not from listening itself.", id:"m5" },
  { m:"If a client seems fine, they probably are", f:"Emotional numbness, performing competence, and appearing 'okay' are common trauma responses. Many of the most deeply affected postpartum families are the hardest to identify because their coping looks like wellness.", id:"m6" },
];

const navItems=[
  {id:"foundations",label:"Trauma Foundations",short:"Foundations",icon:"🌱"},
  {id:"postpartum",label:"Postpartum Responses",short:"Responses",icon:"🌊"},
  {id:"somatic",label:"Somatic Responses",short:"Somatic",icon:"🧬"},
  {id:"storylistening",label:"Story Processing",short:"Listening",icon:"💬"},
  {id:"referral",label:"When to Refer",short:"Referral",icon:"🔗"},
  {id:"secondary",label:"Secondary Trauma",short:"Self-Care",icon:"🌿"},
  {id:"comms",label:"Communication",short:"Language",icon:"🗣️"},
  {id:"scenarios",label:"Scenarios",short:"Scenarios",icon:"🎭"},
  {id:"healing",label:"Healing Paths",short:"Healing",icon:"✨"},
];

const sectionMeta={
  foundations:{title:"Birth Trauma Foundations",sub:"What birth trauma is, why it's defined by experience rather than outcome, and how the same event can be lived differently"},
  postpartum:{title:"Trauma Responses in the Postpartum Period",sub:"Recognizing the emotional and behavioral patterns that may signal unprocessed birth trauma — without diagnosing"},
  somatic:{title:"Somatic Responses to Birth Trauma",sub:"How trauma lives in the body — the nervous system's response, and what it looks like postpartum"},
  storylistening:{title:"The Doula's Role in Birth Story Processing",sub:"Holding space, active listening, and the critical difference between support and therapy"},
  referral:{title:"When and How to Refer",sub:"Recognizing when professional mental health support is needed and how to make warm, destigmatized referrals"},
  secondary:{title:"Secondary Trauma in Birth Workers",sub:"Compassion fatigue, emotional absorption, and caring for yourself so you can care for others"},
  comms:{title:"Trauma-Informed Communication",sub:"Language that opens and language that closes — what helps, what harms, and why the difference matters"},
  scenarios:{title:"Scenario-Based Practice",sub:"Branching scenarios with guided feedback for real birth trauma support moments"},
  healing:{title:"Healing & Recovery Pathways",sub:"How healing happens, what approaches support it, and the hopeful reality that recovery is possible"},
};

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function FoundationsSection(){
  const [active,setActive]=useState(null);
  const t=traumaTypes.find(x=>x.id===active);
  return (
    <div>
      <div style={{background:"rgba(184,120,152,0.08)",border:"1px solid rgba(184,120,152,0.2)",borderRadius:14,padding:16,marginBottom:22}}>
        <p style={{fontSize:13.5,color:C.muted,lineHeight:1.7,margin:0}}><strong style={{color:C.rose}}>Core principle:</strong> Birth trauma is not defined by what happened. It is defined by how the birthing person experienced what happened. A medically routine birth can be deeply traumatic. A medically complex birth can be processed without lasting harm. The nervous system responds to perceived threat — not documented complication.</p>
      </div>
      <div style={{fontSize:10,color:C.faint,fontFamily:"'DM Mono',monospace",letterSpacing:"0.18em",marginBottom:12}}>CLICK A BIRTH SITUATION TO EXPLORE HOW TRAUMA CAN ARISE</div>
      <div style={{display:"flex",gap:9,flexWrap:"wrap",marginBottom:18}}>
        {traumaTypes.map(tt=>(
          <button key={tt.id} onClick={()=>setActive(active===tt.id?null:tt.id)} style={{
            flex:"1 1 145px",background:active===tt.id?`${tt.color}18`:"rgba(200,170,190,0.04)",
            border:`1px solid ${active===tt.id?tt.color:"rgba(200,170,190,0.08)"}`,
            borderRadius:13,padding:"14px 12px",cursor:"pointer",textAlign:"left",transition:"all 0.25s",
          }}>
            <div style={{fontSize:20,marginBottom:5}}>{tt.icon}</div>
            <div style={{fontSize:12,color:active===tt.id?tt.color:C.muted,fontFamily:"'Cormorant Garamond',serif",fontWeight:600,lineHeight:1.3}}>{tt.label}</div>
          </button>
        ))}
      </div>
      {t&&(
        <div style={{background:`linear-gradient(135deg,${t.color}0d,rgba(13,9,14,0.5))`,border:`1px solid ${t.color}28`,borderRadius:18,padding:22}}>
          <div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:16}}>
            <div style={{flex:"1 1 200px",background:"rgba(200,170,190,0.04)",border:"1px solid rgba(200,170,190,0.08)",borderRadius:11,padding:13}}>
              <div style={{fontSize:9.5,color:C.faint,fontFamily:"'DM Mono',monospace",marginBottom:5}}>🩺 CLINICAL PICTURE</div>
              <p style={{fontSize:12.5,color:C.muted,lineHeight:1.6,margin:0}}>{t.clinical}</p>
            </div>
            <div style={{flex:"1 1 200px",background:`${t.color}0c`,border:`1px solid ${t.color}22`,borderRadius:11,padding:13}}>
              <div style={{fontSize:9.5,color:t.color,fontFamily:"'DM Mono',monospace",marginBottom:5}}>💭 EMOTIONAL EXPERIENCE</div>
              <p style={{fontSize:12.5,color:C.muted,lineHeight:1.6,margin:0}}>{t.emotional}</p>
            </div>
          </div>
          <div style={{background:"rgba(184,184,200,0.06)",border:"1px solid rgba(184,184,200,0.15)",borderRadius:11,padding:13,marginBottom:12}}>
            <div style={{fontSize:9.5,color:C.slate,fontFamily:"'DM Mono',monospace",marginBottom:5}}>🔀 WHERE CLINICAL AND EMOTIONAL DIVERGE</div>
            <p style={{fontSize:12.5,color:C.muted,lineHeight:1.6,margin:0}}>{t.diverge}</p>
          </div>
          <div style={{background:"rgba(122,158,138,0.1)",border:"1px solid rgba(122,158,138,0.25)",borderRadius:11,padding:13}}>
            <div style={{fontSize:9.5,color:C.sage,fontFamily:"'DM Mono',monospace",marginBottom:5}}>🔑 KEY INSIGHT</div>
            <p style={{fontSize:13,color:C.cream,lineHeight:1.65,margin:0,fontStyle:"italic"}}>{t.key}</p>
          </div>
        </div>
      )}
      {!active&&<div style={{textAlign:"center",fontSize:12,color:C.faint,fontFamily:"'DM Mono',monospace",padding:"22px 0"}}>↑ Click a birth situation to explore how clinical outcome and emotional experience can diverge</div>}
    </div>
  );
}

function PostpartumSection(){
  const [active,setActive]=useState(null);
  const r=traumaResponses.find(x=>x.id===active);
  return (
    <div>
      <div style={{background:"rgba(152,120,152,0.08)",border:"1px solid rgba(152,120,152,0.18)",borderRadius:12,padding:14,marginBottom:20}}>
        <p style={{fontSize:13,color:C.muted,lineHeight:1.65,margin:0}}>Doulas do not diagnose mental health conditions. This section helps you <em>recognize patterns</em> that may indicate unprocessed birth trauma — so you can respond with compassion and refer appropriately when needed.</p>
      </div>
      <div style={{display:"flex",gap:9,flexWrap:"wrap",marginBottom:18}}>
        {traumaResponses.map(tr=>(
          <button key={tr.id} onClick={()=>setActive(active===tr.id?null:tr.id)} style={{
            flex:"1 1 140px",background:active===tr.id?`${tr.color}18`:"rgba(200,170,190,0.04)",
            border:`1px solid ${active===tr.id?tr.color:"rgba(200,170,190,0.08)"}`,
            borderRadius:13,padding:"14px 12px",cursor:"pointer",textAlign:"left",transition:"all 0.25s",
          }}>
            <div style={{fontSize:20,marginBottom:5}}>{tr.icon}</div>
            <div style={{fontSize:12,color:active===tr.id?tr.color:C.muted,fontFamily:"'Cormorant Garamond',serif",fontWeight:600,lineHeight:1.3}}>{tr.label}</div>
          </button>
        ))}
      </div>
      {r&&(
        <div style={{background:`linear-gradient(135deg,${r.color}0d,rgba(13,9,14,0.5))`,border:`1px solid ${r.color}28`,borderRadius:18,padding:22}}>
          <p style={{fontSize:13.5,color:C.muted,lineHeight:1.7,marginBottom:16}}>{r.desc}</p>
          <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
            <div style={{flex:"1 1 200px"}}>
              <div style={{fontSize:10,color:C.faint,fontFamily:"'DM Mono',monospace",letterSpacing:"0.15em",marginBottom:10}}>WHAT THIS MAY LOOK LIKE</div>
              {r.examples.map((e,i)=>(
                <div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
                  <div style={{width:5,height:5,borderRadius:"50%",background:r.color,flexShrink:0,marginTop:5}}/>
                  <span style={{fontSize:12.5,color:C.muted,lineHeight:1.55,fontStyle:"italic"}}>{e}</span>
                </div>
              ))}
            </div>
            <div style={{flex:"1 1 200px"}}>
              <div style={{background:`${r.color}10`,border:`1px solid ${r.color}25`,borderRadius:12,padding:14}}>
                <div style={{fontSize:10,color:r.color,fontFamily:"'DM Mono',monospace",marginBottom:8}}>🌸 HOW DOULAS CAN RESPOND</div>
                <p style={{fontSize:13,color:C.muted,lineHeight:1.65,margin:0}}>{r.doula}</p>
              </div>
            </div>
          </div>
        </div>
      )}
      {!active&&<div style={{textAlign:"center",fontSize:12,color:C.faint,fontFamily:"'DM Mono',monospace",padding:"22px 0"}}>↑ Click a trauma response pattern to explore what it looks like and how doulas can respond</div>}
    </div>
  );
}

function SomaticSection(){
  const [active,setActive]=useState(null);
  const s=somaticData.find(x=>x.id===active);
  return (
    <div>
      <div style={{background:"rgba(136,152,184,0.08)",border:"1px solid rgba(136,152,184,0.18)",borderRadius:12,padding:14,marginBottom:20}}>
        <p style={{fontSize:13,color:C.muted,lineHeight:1.65,margin:0}}>Trauma is not stored only as memory — it is stored in the body. Understanding the nervous system's responses helps doulas recognize somatic signs of trauma without interpreting or diagnosing, and respond in ways that support physiological regulation rather than inadvertently triggering it.</p>
      </div>
      <div style={{display:"flex",gap:9,flexWrap:"wrap",marginBottom:18}}>
        {somaticData.map(sd=>(
          <button key={sd.id} onClick={()=>setActive(active===sd.id?null:sd.id)} style={{
            flex:"1 1 155px",background:active===sd.id?`${sd.color}18`:"rgba(200,170,190,0.04)",
            border:`1px solid ${active===sd.id?sd.color:"rgba(200,170,190,0.08)"}`,
            borderRadius:13,padding:"14px 12px",cursor:"pointer",textAlign:"left",transition:"all 0.25s",
          }}>
            <div style={{fontSize:22,marginBottom:5}}>{sd.icon}</div>
            <div style={{fontSize:12,color:active===sd.id?sd.color:C.muted,fontFamily:"'Cormorant Garamond',serif",fontWeight:600,lineHeight:1.3}}>{sd.label}</div>
          </button>
        ))}
      </div>
      {s&&(
        <div style={{background:`linear-gradient(135deg,${s.color}0d,rgba(13,9,14,0.5))`,border:`1px solid ${s.color}28`,borderRadius:18,padding:22}}>
          <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
            {[
              {label:"🧬 NERVOUS SYSTEM RESPONSE",content:s.nervous},
              {label:"🌊 DURING BIRTH",content:s.birth},
              {label:"🌸 POSTPARTUM MANIFESTATION",content:s.postpartum},
            ].map((item,i)=>(
              <div key={i} style={{flex:"1 1 195px",background:"rgba(200,170,190,0.04)",border:"1px solid rgba(200,170,190,0.08)",borderRadius:11,padding:13}}>
                <div style={{fontSize:9.5,color:s.color,fontFamily:"'DM Mono',monospace",marginBottom:6}}>{item.label}</div>
                <p style={{fontSize:12.5,color:C.muted,lineHeight:1.6,margin:0}}>{item.content}</p>
              </div>
            ))}
          </div>
          <div style={{background:`${s.color}0c`,border:`1px solid ${s.color}22`,borderRadius:11,padding:13,marginTop:12}}>
            <div style={{fontSize:9.5,color:s.color,fontFamily:"'DM Mono',monospace",marginBottom:5}}>🌿 DOULA AWARENESS & RESPONSE</div>
            <p style={{fontSize:13,color:C.muted,lineHeight:1.65,margin:0}}>{s.trigger}</p>
          </div>
        </div>
      )}
      {!active&&<div style={{textAlign:"center",fontSize:12,color:C.faint,fontFamily:"'DM Mono',monospace",padding:"22px 0"}}>↑ Select a nervous system state to understand its birth and postpartum expression</div>}
    </div>
  );
}

function StorySection(){
  const [active,setActive]=useState(null);
  const ph=storyPhases.find(x=>x.id===active);
  return (
    <div>
      <div style={{display:"flex",gap:9,flexWrap:"wrap",marginBottom:18}}>
        {storyPhases.map(sp=>(
          <button key={sp.id} onClick={()=>setActive(active===sp.id?null:sp.id)} style={{
            flex:"1 1 165px",background:active===sp.id?`${sp.color}18`:"rgba(200,170,190,0.04)",
            border:`1px solid ${active===sp.id?sp.color:"rgba(200,170,190,0.08)"}`,
            borderRadius:13,padding:"14px 12px",cursor:"pointer",textAlign:"left",transition:"all 0.25s",
          }}>
            <div style={{fontSize:22,marginBottom:5}}>{sp.icon}</div>
            <div style={{fontSize:12,color:active===sp.id?sp.color:C.muted,fontFamily:"'Cormorant Garamond',serif",fontWeight:600,lineHeight:1.3}}>{sp.label}</div>
          </button>
        ))}
      </div>
      {ph&&(
        <div style={{background:`linear-gradient(135deg,${ph.color}0d,rgba(13,9,14,0.5))`,border:`1px solid ${ph.color}28`,borderRadius:18,padding:22}}>
          <p style={{fontSize:13.5,color:C.muted,lineHeight:1.7,marginBottom:16}}>{ph.content}</p>
          <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
            <div style={{flex:"1 1 200px"}}>
              <div style={{fontSize:10,color:C.faint,fontFamily:"'DM Mono',monospace",letterSpacing:"0.15em",marginBottom:10}}>IN PRACTICE</div>
              {ph.practical.map((p,i)=>(
                <div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
                  <div style={{width:5,height:5,borderRadius:"50%",background:ph.id==="phrases"?(p.startsWith("✓")?C.sage:C.warn):ph.color,flexShrink:0,marginTop:5}}/>
                  <span style={{fontSize:12.5,color:ph.id==="phrases"?(p.startsWith("✓")?"rgba(122,158,138,0.9)":"rgba(200,104,88,0.85)"):C.muted,lineHeight:1.55}}>{p}</span>
                </div>
              ))}
            </div>
            <div style={{flex:"1 1 200px",background:`${ph.color}0e`,border:`1px solid ${ph.color}28`,borderRadius:12,padding:14}}>
              <div style={{fontSize:10,color:ph.color,fontFamily:"'DM Mono',monospace",marginBottom:8}}>💬 WORDS TO USE</div>
              <p style={{fontSize:13.5,color:C.cream,lineHeight:1.7,fontStyle:"italic",margin:0}}>{ph.phrase}</p>
            </div>
          </div>
        </div>
      )}
      {!active&&<div style={{textAlign:"center",fontSize:12,color:C.faint,fontFamily:"'DM Mono',monospace",padding:"22px 0"}}>↑ Select a dimension of birth story support to explore what it means and how to practice it</div>}
    </div>
  );
}

function ReferralSection(){
  const [active,setActive]=useState(null);
  const rs=referralSigns.find(x=>x.id===active);
  return (
    <div>
      <div style={{display:"flex",gap:9,flexWrap:"wrap",marginBottom:18}}>
        {referralSigns.map(r=>(
          <button key={r.id} onClick={()=>setActive(active===r.id?null:r.id)} style={{
            flex:"1 1 155px",background:active===r.id?`${r.color}18`:"rgba(200,170,190,0.04)",
            border:`1px solid ${active===r.id?r.color:"rgba(200,170,190,0.08)"}`,
            borderRadius:13,padding:"14px 12px",cursor:"pointer",textAlign:"left",transition:"all 0.25s",
          }}>
            <div style={{fontSize:22,marginBottom:5}}>{r.icon}</div>
            <div style={{fontSize:12,color:active===r.id?r.color:C.muted,fontFamily:"'Cormorant Garamond',serif",fontWeight:600,lineHeight:1.3}}>{r.label}</div>
          </button>
        ))}
      </div>
      {rs&&(
        <div style={{background:`linear-gradient(135deg,${rs.color}0d,rgba(13,9,14,0.5))`,border:`1px solid ${rs.color}28`,borderRadius:18,padding:22}}>
          <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
            <div style={{flex:"1 1 200px"}}>
              <div style={{fontSize:10,color:C.faint,fontFamily:"'DM Mono',monospace",letterSpacing:"0.15em",marginBottom:10}}>WHAT YOU MAY OBSERVE</div>
              {rs.signs.map((s,i)=>(
                <div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
                  <div style={{width:5,height:5,borderRadius:"50%",background:rs.color,flexShrink:0,marginTop:5}}/>
                  <span style={{fontSize:12.5,color:C.muted,lineHeight:1.55}}>{s}</span>
                </div>
              ))}
            </div>
            <div style={{flex:"1 1 220px"}}>
              <div style={{background:`${rs.color}10`,border:`1px solid ${rs.color}28`,borderRadius:12,padding:14,marginBottom:12}}>
                <div style={{fontSize:10,color:rs.color,fontFamily:"'DM Mono',monospace",marginBottom:8}}>💬 HOW TO RESPOND</div>
                <p style={{fontSize:13,color:C.cream,lineHeight:1.65,fontStyle:"italic",margin:0}}>{rs.respond}</p>
              </div>
              {rs.id==="selfharm"&&(
                <div style={{background:"rgba(200,104,88,0.12)",border:"1px solid rgba(200,104,88,0.3)",borderRadius:12,padding:14}}>
                  <div style={{fontSize:10,color:C.warn,fontFamily:"'DM Mono',monospace",marginBottom:6}}>🚨 THIS IS URGENT</div>
                  <p style={{fontSize:12.5,color:"rgba(237,232,236,0.72)",lineHeight:1.6,margin:0}}>If a client expresses thoughts of self-harm or harm to their baby: do not leave them alone. Contact their provider or emergency services with them, not after. This is a medical emergency equivalent to hemorrhage.</p>
                </div>
              )}
              <div style={{background:"rgba(90,152,168,0.09)",border:"1px solid rgba(90,152,168,0.22)",borderRadius:12,padding:12,marginTop:rs.id==="selfharm"?12:0}}>
                <div style={{fontSize:10,color:C.teal,fontFamily:"'DM Mono',monospace",marginBottom:5}}>📍 KEY RESOURCE</div>
                <p style={{fontSize:12,color:C.muted,lineHeight:1.55,margin:0}}>Postpartum Support International (PSI): <strong style={{color:C.teal}}>postpartum.net</strong> — provider directory, peer mentor program, warmline: 1-800-944-4773</p>
              </div>
            </div>
          </div>
        </div>
      )}
      {!active&&<div style={{textAlign:"center",fontSize:12,color:C.faint,fontFamily:"'DM Mono',monospace",padding:"22px 0"}}>↑ Click a referral signal to explore what to watch for and how to respond</div>}
    </div>
  );
}

function SecondarySection(){
  const [active,setActive]=useState(null);
  const st=secondaryTrauma.find(x=>x.id===active);
  return (
    <div>
      <div style={{background:"rgba(122,158,138,0.08)",border:"1px solid rgba(122,158,138,0.2)",borderRadius:12,padding:14,marginBottom:20}}>
        <p style={{fontSize:13,color:C.muted,lineHeight:1.65,margin:0}}>Supporting families through birth trauma is profound, meaningful work — and it carries an occupational risk. This section is about caring for yourself so you can genuinely care for others. Secondary trauma in birth workers is not weakness. It is the natural cost of open-hearted presence.</p>
      </div>
      <div style={{display:"flex",gap:9,flexWrap:"wrap",marginBottom:18}}>
        {secondaryTrauma.map(s=>(
          <button key={s.id} onClick={()=>setActive(active===s.id?null:s.id)} style={{
            flex:"1 1 155px",background:active===s.id?`${s.color}18`:"rgba(200,170,190,0.04)",
            border:`1px solid ${active===s.id?s.color:"rgba(200,170,190,0.08)"}`,
            borderRadius:13,padding:"14px 12px",cursor:"pointer",textAlign:"left",transition:"all 0.25s",
          }}>
            <div style={{fontSize:22,marginBottom:5}}>{s.icon}</div>
            <div style={{fontSize:12,color:active===s.id?s.color:C.muted,fontFamily:"'Cormorant Garamond',serif",fontWeight:600,lineHeight:1.3}}>{s.label}</div>
          </button>
        ))}
      </div>
      {st&&(
        <div style={{background:`linear-gradient(135deg,${st.color}0d,rgba(13,9,14,0.5))`,border:`1px solid ${st.color}28`,borderRadius:18,padding:22}}>
          <p style={{fontSize:13.5,color:C.muted,lineHeight:1.7,marginBottom:16}}>{st.desc}</p>
          <div style={{display:"flex",gap:14,flexWrap:"wrap"}}>
            <div style={{flex:"1 1 200px"}}>
              <div style={{fontSize:10,color:C.faint,fontFamily:"'DM Mono',monospace",letterSpacing:"0.15em",marginBottom:10}}>SIGNS TO RECOGNIZE</div>
              {st.signs.map((s,i)=>(
                <div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
                  <div style={{width:5,height:5,borderRadius:"50%",background:st.color,flexShrink:0,marginTop:5}}/>
                  <span style={{fontSize:12.5,color:C.muted,lineHeight:1.55}}>{s}</span>
                </div>
              ))}
            </div>
            {st.practices&&(
              <div style={{flex:"1 1 200px"}}>
                <div style={{fontSize:10,color:C.faint,fontFamily:"'DM Mono',monospace",letterSpacing:"0.15em",marginBottom:10}}>PRACTICES THAT HELP</div>
                {st.practices.map((p,i)=>(
                  <div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
                    <div style={{width:5,height:5,borderRadius:"50%",background:C.sage,flexShrink:0,marginTop:5}}/>
                    <span style={{fontSize:12.5,color:C.muted,lineHeight:1.55}}>{p}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div style={{background:`${st.color}0c`,border:`1px solid ${st.color}22`,borderRadius:11,padding:12,marginTop:14}}>
            <div style={{fontSize:9.5,color:st.color,fontFamily:"'DM Mono',monospace",marginBottom:5}}>🔑 KEY INSIGHT</div>
            <p style={{fontSize:13,color:C.cream,lineHeight:1.65,fontStyle:"italic",margin:0}}>{st.key}</p>
          </div>
        </div>
      )}
      {!active&&<div style={{textAlign:"center",fontSize:12,color:C.faint,fontFamily:"'DM Mono',monospace",padding:"22px 0"}}>↑ Select a topic to explore secondary trauma patterns and self-care approaches</div>}
    </div>
  );
}

function CommsSection(){
  const [show,setShow]=useState({});
  return (
    <div>
      <div style={{background:"rgba(184,120,152,0.08)",border:"1px solid rgba(184,120,152,0.18)",borderRadius:12,padding:14,marginBottom:20}}>
        <p style={{fontSize:13,color:C.muted,lineHeight:1.65,margin:0}}>In birth trauma support, words are not neutral. The right phrase can create safety that allows a person to begin healing. The wrong phrase can make them feel more alone than before they spoke. Click each card to reveal the contrast and understand why it matters.</p>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {commCards.map((card,i)=>{
          const open=!!show[i];
          return (
            <div key={i} onClick={()=>setShow(p=>({...p,[i]:!open}))} style={{
              background:open?"rgba(200,170,190,0.07)":"rgba(200,170,190,0.03)",
              border:`1px solid ${open?"rgba(200,170,190,0.2)":"rgba(200,170,190,0.07)"}`,
              borderRadius:14,padding:"16px 18px",cursor:"pointer",transition:"all 0.2s",
            }}>
              <div style={{display:"flex",gap:14,alignItems:"flex-start",flexWrap:"wrap"}}>
                <div style={{flex:"1 1 200px",display:"flex",gap:10,alignItems:"flex-start"}}>
                  <span style={{fontSize:13,color:C.sage,fontFamily:"'DM Mono',monospace",flexShrink:0,marginTop:1}}>✓</span>
                  <span style={{fontSize:13,color:open?"rgba(122,158,138,0.9)":C.muted,lineHeight:1.55,fontStyle:"italic"}}>{card.helps}</span>
                </div>
                <div style={{flex:"1 1 200px",display:"flex",gap:10,alignItems:"flex-start"}}>
                  <span style={{fontSize:13,color:C.warn,fontFamily:"'DM Mono',monospace",flexShrink:0,marginTop:1}}>✗</span>
                  <span style={{fontSize:13,color:open?"rgba(200,104,88,0.8)":C.muted,lineHeight:1.55,fontStyle:"italic"}}>{card.harms}</span>
                </div>
                <span style={{fontSize:12,color:C.faint,fontFamily:"'DM Mono',monospace",flexShrink:0}}>{open?"▲":"▼"}</span>
              </div>
              {open&&(
                <div style={{marginTop:12,paddingTop:12,borderTop:"1px solid rgba(200,170,190,0.1)",background:"rgba(200,170,190,0.04)",borderRadius:8,padding:"10px 14px",marginTop:14}}>
                  <div style={{fontSize:9.5,color:C.rose,fontFamily:"'DM Mono',monospace",marginBottom:4}}>WHY THIS MATTERS</div>
                  <p style={{fontSize:12.5,color:C.muted,lineHeight:1.6,margin:0}}>{card.why}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ScenariosSection(){
  const [scIdx,setScIdx]=useState(0);
  const [chosen,setChosen]=useState(null);
  const sc=branchScenarios[scIdx];
  const ch=chosen!==null?sc.choices[chosen]:null;
  const outBg={correct:"rgba(122,158,138,0.15)",partial:"rgba(184,152,88,0.12)",wrong:"rgba(200,104,88,0.12)"};
  const outBdr={correct:C.sage,partial:C.gold,wrong:C.warn};
  const outLabel={correct:"✅ Strong Response",partial:"⚠️ Partial — There's a Stronger Way",wrong:"❌ This Response Causes Harm"};
  return (
    <div>
      <div style={{display:"flex",gap:8,flexWrap:"wrap",marginBottom:18}}>
        {branchScenarios.map((s,i)=>(
          <button key={s.id} onClick={()=>{setScIdx(i);setChosen(null);}} style={{
            flex:"1 1 135px",background:scIdx===i?`${s.color}18`:"rgba(200,170,190,0.04)",
            border:`1px solid ${scIdx===i?s.color:"rgba(200,170,190,0.08)"}`,
            borderRadius:12,padding:"12px 11px",cursor:"pointer",textAlign:"left",transition:"all 0.2s",
          }}>
            <div style={{fontSize:18,marginBottom:4}}>{s.icon}</div>
            <div style={{fontSize:11,color:scIdx===i?s.color:C.muted,fontFamily:"'DM Mono',monospace",lineHeight:1.3}}>{s.title}</div>
          </button>
        ))}
      </div>
      <div style={{background:`${sc.color}0c`,border:`1px solid ${sc.color}28`,borderRadius:18,padding:22}}>
        <div style={{fontSize:10,color:sc.color,fontFamily:"'DM Mono',monospace",letterSpacing:"0.15em",marginBottom:10}}>📋 THE SCENARIO</div>
        <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:18,color:C.cream,lineHeight:1.65,marginBottom:20}}>{sc.setup}</p>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {sc.choices.map((c,i)=>{
            const isSel=chosen===i;
            return (
              <button key={i} onClick={()=>{if(chosen===null)setChosen(i);}} style={{
                background:isSel?outBg[c.outcome]:"rgba(200,170,190,0.04)",
                border:`1px solid ${isSel?outBdr[c.outcome]:"rgba(200,170,190,0.1)"}`,
                borderRadius:11,padding:"11px 15px",textAlign:"left",
                cursor:chosen===null?"pointer":"default",color:isSel?C.cream:C.muted,fontSize:13,lineHeight:1.5,transition:"all 0.25s",
              }}><span style={{opacity:0.5,fontFamily:"'DM Mono',monospace",fontSize:11}}>{String.fromCharCode(65+i)}. </span>{c.text}</button>
            );
          })}
        </div>
        {ch&&(
          <div style={{background:outBg[ch.outcome],border:`1px solid ${outBdr[ch.outcome]}`,borderRadius:14,padding:18,marginTop:16}}>
            <div style={{fontSize:11,color:outBdr[ch.outcome],fontFamily:"'DM Mono',monospace",marginBottom:8}}>{outLabel[ch.outcome]}</div>
            <p style={{fontSize:13.5,color:C.muted,lineHeight:1.65,margin:0}}>{ch.feedback}</p>
            <button onClick={()=>setChosen(null)} style={{marginTop:14,background:"rgba(200,170,190,0.07)",border:"1px solid rgba(200,170,190,0.15)",borderRadius:8,padding:"6px 16px",color:C.muted,fontSize:11,fontFamily:"'DM Mono',monospace",cursor:"pointer"}}>Try Again</button>
          </div>
        )}
      </div>
    </div>
  );
}

function HealingSection(){
  const [active,setActive]=useState(null);
  const [qIdx,setQIdx]=useState(0);
  const [sel,setSel]=useState(null);
  const [score,setScore]=useState(0);
  const [done,setDone]=useState(false);
  const [mythOpen,setMythOpen]=useState({});
  const hp=healingPaths.find(x=>x.id===active);
  const q=quizzes[qIdx];
  const answer=(i)=>{if(sel!==null)return;setSel(i);if(i===q.correct)setScore(s=>s+1);};
  const next=()=>{if(qIdx<quizzes.length-1){setQIdx(q=>q+1);setSel(null);}else setDone(true);};
  const reset=()=>{setQIdx(0);setSel(null);setScore(0);setDone(false);};
  return (
    <div>
      <div style={{background:"rgba(122,158,138,0.08)",border:"1px solid rgba(122,158,138,0.2)",borderRadius:14,padding:16,marginBottom:22}}>
        <p style={{fontSize:13.5,color:C.muted,lineHeight:1.7,margin:0}}><strong style={{color:C.sage}}>Healing is possible.</strong> Birth trauma does not have to define a parent's experience of parenthood. With appropriate support — professional, communal, and personal — the birth story can be integrated, meaning can be made, and genuine recovery happens. Doulas cannot provide healing, but they can be a pivotal point on the path to it.</p>
      </div>
      <div style={{display:"flex",gap:9,flexWrap:"wrap",marginBottom:18}}>
        {healingPaths.map(hp=>(
          <button key={hp.id} onClick={()=>setActive(active===hp.id?null:hp.id)} style={{
            flex:"1 1 155px",background:active===hp.id?`${hp.color}18`:"rgba(200,170,190,0.04)",
            border:`1px solid ${active===hp.id?hp.color:"rgba(200,170,190,0.08)"}`,
            borderRadius:13,padding:"14px 12px",cursor:"pointer",textAlign:"left",transition:"all 0.25s",
          }}>
            <div style={{fontSize:22,marginBottom:5}}>{hp.icon}</div>
            <div style={{fontSize:12,color:active===hp.id?hp.color:C.muted,fontFamily:"'Cormorant Garamond',serif",fontWeight:600,lineHeight:1.3}}>{hp.label}</div>
          </button>
        ))}
      </div>
      {hp&&(
        <div style={{background:`linear-gradient(135deg,${hp.color}0d,rgba(13,9,14,0.5))`,border:`1px solid ${hp.color}28`,borderRadius:18,padding:22,marginBottom:28}}>
          <p style={{fontSize:13.5,color:C.muted,lineHeight:1.7,marginBottom:16}}>{hp.desc}</p>
          <div style={{fontSize:10,color:C.faint,fontFamily:"'DM Mono',monospace",letterSpacing:"0.15em",marginBottom:10}}>APPROACHES & MODALITIES</div>
          {hp.modalities.map((m,i)=>(
            <div key={i} style={{display:"flex",gap:8,marginBottom:7}}>
              <div style={{width:5,height:5,borderRadius:"50%",background:hp.color,flexShrink:0,marginTop:5}}/>
              <span style={{fontSize:12.5,color:C.muted,lineHeight:1.55}}>{m}</span>
            </div>
          ))}
          <div style={{background:"rgba(90,152,168,0.09)",border:"1px solid rgba(90,152,168,0.22)",borderRadius:10,padding:12,marginTop:14}}>
            <div style={{fontSize:9.5,color:C.teal,fontFamily:"'DM Mono',monospace",marginBottom:4}}>📍 ACCESS</div>
            <p style={{fontSize:12,color:C.muted,lineHeight:1.55,margin:0}}>{hp.access}</p>
          </div>
        </div>
      )}

      <div style={{marginBottom:36}}>
        <div style={{fontSize:10,color:C.faint,fontFamily:"'DM Mono',monospace",letterSpacing:"0.18em",marginBottom:14}}>
          KNOWLEDGE CHECK {done?`— ${score}/${quizzes.length} CORRECT`:`— QUESTION ${qIdx+1} OF ${quizzes.length}`}
        </div>
        {!done?(
          <div style={{background:"rgba(200,170,190,0.04)",border:"1px solid rgba(200,170,190,0.1)",borderRadius:16,padding:22}}>
            <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:21,color:C.cream,lineHeight:1.5,marginBottom:18}}>{q.q}</p>
            <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:sel!==null?16:0}}>
              {q.options.map((opt,i)=>{
                let bg="rgba(200,170,190,0.04)",bdr="rgba(200,170,190,0.1)",clr=C.muted;
                if(sel!==null){if(i===q.correct){bg="rgba(122,158,138,0.2)";bdr=C.sage;clr=C.sage;}else if(i===sel){bg="rgba(200,104,88,0.15)";bdr=C.warn;clr=C.warn;}}
                return <button key={i} onClick={()=>answer(i)} style={{background:bg,border:`1px solid ${bdr}`,borderRadius:10,padding:"10px 14px",textAlign:"left",cursor:sel!==null?"default":"pointer",color:clr,fontSize:13,fontFamily:"'DM Mono',monospace",transition:"all 0.2s"}}><span style={{opacity:0.5}}>{String.fromCharCode(65+i)}. </span>{opt}</button>;
              })}
            </div>
            {sel!==null&&(
              <>
                <div style={{background:"rgba(200,170,190,0.05)",border:"1px solid rgba(200,170,190,0.1)",borderRadius:10,padding:14,marginBottom:14,marginTop:16}}>
                  <div style={{fontSize:10,color:C.rose,fontFamily:"'DM Mono',monospace",marginBottom:6}}>EXPLANATION</div>
                  <p style={{fontSize:13,color:C.muted,lineHeight:1.65,margin:0}}>{q.exp}</p>
                </div>
                <button onClick={next} style={{background:`${C.rose}20`,border:`1px solid ${C.rose}`,borderRadius:10,padding:"8px 20px",color:C.rose,fontSize:12,fontFamily:"'DM Mono',monospace",cursor:"pointer"}}>{qIdx<quizzes.length-1?"Next Question →":"See Results →"}</button>
              </>
            )}
          </div>
        ):(
          <div style={{background:"rgba(200,170,190,0.04)",border:"1px solid rgba(200,170,190,0.1)",borderRadius:16,padding:28,textAlign:"center"}}>
            <div style={{fontSize:44,marginBottom:12}}>{score===quizzes.length?"🌟":score>=4?"🌸":"🌱"}</div>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:30,color:C.cream,marginBottom:8}}>{score}/{quizzes.length} Correct</div>
            <p style={{color:C.muted,fontSize:14,marginBottom:20,maxWidth:420,margin:"0 auto 20px"}}>{score===quizzes.length?"Strong foundation in trauma-informed birth support.":score>=4?"Good understanding — revisit the sections where you felt uncertain.":"Great start — explore Foundations, Postpartum Responses, and Communication sections to build your base."}</p>
            <button onClick={reset} style={{background:`${C.rose}20`,border:`1px solid ${C.rose}`,borderRadius:10,padding:"8px 20px",color:C.rose,fontSize:12,fontFamily:"'DM Mono',monospace",cursor:"pointer"}}>Retry Quiz</button>
          </div>
        )}
      </div>

      <div>
        <div style={{fontSize:10,color:C.faint,fontFamily:"'DM Mono',monospace",letterSpacing:"0.18em",marginBottom:14}}>MYTH vs FACT — CLICK TO REVEAL</div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {myths.map(mt=>{
            const open=!!mythOpen[mt.id];
            return (
              <div key={mt.id} onClick={()=>setMythOpen(p=>({...p,[mt.id]:!open}))} style={{background:open?"rgba(200,170,190,0.06)":"rgba(200,170,190,0.03)",border:`1px solid ${open?"rgba(200,170,190,0.18)":"rgba(200,170,190,0.07)"}`,borderRadius:12,padding:"14px 16px",cursor:"pointer",transition:"all 0.2s"}}>
                <div style={{display:"flex",gap:12,alignItems:"flex-start"}}>
                  <span style={{fontSize:12,color:C.warn,fontFamily:"'DM Mono',monospace",flexShrink:0,marginTop:1}}>{open?"✗":"?"} MYTH:</span>
                  <span style={{fontSize:13,color:C.muted,lineHeight:1.5}}>{mt.m}</span>
                </div>
                {open&&<div style={{marginTop:10,paddingTop:10,borderTop:"1px solid rgba(200,170,190,0.08)",display:"flex",gap:12,alignItems:"flex-start"}}><span style={{fontSize:12,color:C.sage,fontFamily:"'DM Mono',monospace",flexShrink:0,marginTop:1}}>✓ FACT:</span><span style={{fontSize:13,color:"rgba(237,232,236,0.72)",lineHeight:1.6}}>{mt.f}</span></div>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────
export default function BirthTraumaGuide(){
  const [section,setSection]=useState("foundations");
  const [ready,setReady]=useState(false);
  useEffect(()=>{setTimeout(()=>setReady(true),100);},[]);
  const meta=sectionMeta[section]||{title:"",sub:""};
  const idx=navItems.findIndex(n=>n.id===section);
  const prev=navItems[idx-1],next=navItems[idx+1];
  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(155deg,#0d090e 0%,#0e0b0f 50%,#090b10 100%)",fontFamily:"'Georgia',serif",color:C.cream}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=DM+Mono:wght@300;400;500&display=swap');button{outline:none;}*{box-sizing:border-box;}::-webkit-scrollbar{width:4px;height:4px;}::-webkit-scrollbar-thumb{background:rgba(184,120,152,0.2);border-radius:2px;}`}</style>
      <div style={{background:"rgba(13,9,14,0.92)",backdropFilter:"blur(24px)",borderBottom:"1px solid rgba(200,170,190,0.07)",padding:"20px 24px 0",position:"sticky",top:0,zIndex:50}}>
        <div style={{maxWidth:1020,margin:"0 auto"}}>
          <div style={{opacity:ready?1:0,transform:ready?"none":"translateY(-10px)",transition:"all 0.5s ease"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",flexWrap:"wrap",gap:8,marginBottom:16}}>
              <div>
                <div style={{fontSize:9.5,letterSpacing:"0.32em",color:"rgba(237,232,236,0.28)",fontFamily:"'DM Mono',monospace",textTransform:"uppercase",marginBottom:4}}>Interactive Learning Guide · Birth Worker Series</div>
                <h1 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(22px,3.8vw,36px)",margin:0,lineHeight:1.1,fontWeight:700,background:"linear-gradient(135deg,#EDE8EC,#B87898,#7A9E8A,#9888C0)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>
                  Birth Trauma & Healing
                  <span style={{fontWeight:400,fontStyle:"italic",fontSize:"0.68em"}}> — Recognition, Support & Recovery</span>
                </h1>
              </div>
              <div style={{fontSize:10,color:"rgba(237,232,236,0.22)",fontFamily:"'DM Mono',monospace",textAlign:"right"}}>9 Sections · Trauma-Informed Care</div>
            </div>
            <div style={{display:"flex",gap:0,overflowX:"auto",marginLeft:-4}}>
              {navItems.map(nav=>(
                <button key={nav.id} onClick={()=>setSection(nav.id)} style={{background:"transparent",border:"none",borderBottom:`2px solid ${section===nav.id?C.rose:"transparent"}`,padding:"8px 12px",cursor:"pointer",transition:"all 0.2s",whiteSpace:"nowrap",color:section===nav.id?C.rose:"rgba(237,232,236,0.38)",fontSize:11,fontFamily:"'DM Mono',monospace"}}>{nav.icon} {nav.short}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div style={{maxWidth:1020,margin:"0 auto",padding:"30px 20px 70px"}}>
        <div style={{opacity:ready?1:0,transform:ready?"none":"translateY(18px)",transition:"all 0.5s ease 0.08s"}}>
          <div style={{marginBottom:24}}>
            <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:"clamp(20px,3vw,30px)",margin:"0 0 4px",fontWeight:600}}>{meta.title}</h2>
            <p style={{color:C.faint,fontSize:12.5,margin:0,fontFamily:"'DM Mono',monospace"}}>{meta.sub}</p>
          </div>
          <div style={{background:"rgba(200,170,190,0.025)",border:"1px solid rgba(200,170,190,0.07)",borderRadius:22,padding:"26px 24px"}}>
            {section==="foundations"&&<FoundationsSection/>}
            {section==="postpartum"&&<PostpartumSection/>}
            {section==="somatic"&&<SomaticSection/>}
            {section==="storylistening"&&<StorySection/>}
            {section==="referral"&&<ReferralSection/>}
            {section==="secondary"&&<SecondarySection/>}
            {section==="comms"&&<CommsSection/>}
            {section==="scenarios"&&<ScenariosSection/>}
            {section==="healing"&&<HealingSection/>}
          </div>
          <div style={{display:"flex",justifyContent:"space-between",marginTop:28,paddingTop:20,borderTop:"1px solid rgba(200,170,190,0.06)"}}>
            {prev?<button onClick={()=>setSection(prev.id)} style={{background:"rgba(200,170,190,0.05)",border:"1px solid rgba(200,170,190,0.1)",borderRadius:10,padding:"8px 18px",color:"rgba(237,232,236,0.45)",fontSize:11.5,fontFamily:"'DM Mono',monospace",cursor:"pointer"}}>← {prev.short}</button>:<div/>}
            {next?<button onClick={()=>setSection(next.id)} style={{background:`${C.rose}18`,border:`1px solid ${C.rose}40`,borderRadius:10,padding:"8px 18px",color:C.rose,fontSize:11.5,fontFamily:"'DM Mono',monospace",cursor:"pointer"}}>{next.short} →</button>:<div/>}
          </div>
          <div style={{textAlign:"center",fontSize:10,color:"rgba(237,232,236,0.16)",fontFamily:"'DM Mono',monospace",marginTop:28,lineHeight:1.6}}>
            Educational resource for doulas, birth workers, and families.<br/>
            Doulas do not diagnose or treat trauma. This guide supports compassionate recognition and appropriate referral.
          </div>
        </div>
      </div>
    </div>
  );
}
