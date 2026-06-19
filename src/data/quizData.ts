export interface QuizQuestion {
  id: number;
  question: string;
  questionHi: string;
  options: {
    id: string;
    text: string;
    textHi: string;
    style: string;
  }[];
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "Your partner uploads a really good picture. What do you reply?",
    questionHi: "Partner ne ek bahut achi photo upload ki. Kya reply karoge?",
    options: [
      { id: 'a', text: "Drop a funny comment like 'Who is this person and what did they do with my bro?'", textHi: "'Yeh kaun hai aur mere bhai/behen ko kya kiya?' jaise funny comment", style: 'comedian' },
      { id: 'b', text: "'You look really beautiful. This made my day.'", textHi: "'Bahut sundar lag rahe/rahi ho. Din ban gaya.'", style: 'soft-romantic' },
      { id: 'c', text: "'That light hitting your jawline is absolutely unfair.'", textHi: "'Us lighting mein tumhara jawline bilkul unfair hai.'", style: 'compliment-sniper' },
      { id: 'd', text: "React with ❤️ but don't say anything. Maybe replay their story 3 times.", textHi: "❤️ react karo lekin kuch bolo mat. Story 3 baar replay karo bas.", style: 'shy-signal' },
      { id: 'e', text: "'Okay, I need you to stop looking this good. I have things to do today.'", textHi: "'Itna acha dikhna band karo. Aaj kaam bhi karna hai mujhe.'", style: 'confident-charmer' },
      { id: 'f', text: "'Excuse me, do you have a licence for this level of cuteness?'", textHi: "'Excuse me, itni cuteness ka licence hai kya?'", style: 'chaos-flirter' },
    ],
  },
  {
    id: 2,
    question: "Your partner compliments you. What's your automatic response?",
    questionHi: "Partner ne compliment diya. Tumhara automatic response kya hoga?",
    options: [
      { id: 'a', text: "'Obviously. I woke up and chose to be stunning.'", textHi: "'Obviously. Aaj utha aur stunning hone ka decision liya.'", style: 'comedian' },
      { id: 'b', text: "'That means a lot coming from you. Seriously.'", textHi: "'Tumse sunke bahut acha laga. Sach mein.'", style: 'soft-romantic' },
      { id: 'c', text: "'Thank you. And have you looked in a mirror today? Because wow.'", textHi: "'Thank you. Aur aaj aaine mein dekha? Because wow.'", style: 'compliment-sniper' },
      { id: 'd', text: "Smile, look away, and change the subject because you're dying inside.", textHi: "Smile karo, nazar hatao, topic change karo kyunki andar se pighal rahe ho.", style: 'shy-signal' },
      { id: 'e', text: "'I appreciate that. Your taste is clearly excellent.'", textHi: "'Thank you. Tumhari taste clearly excellent hai.'", style: 'confident-charmer' },
      { id: 'f', text: "'Finally, the recognition I deserve. I'd like to thank my genes.'", textHi: "'Finally, deserved recognition. Main apne genes ko thank karna chahta/chahti hoon.'", style: 'chaos-flirter' },
    ],
  },
  {
    id: 3,
    question: "You're sitting close together. What do you naturally do?",
    questionHi: "Tum dono paas baithe ho. Naturally kya karte ho?",
    options: [
      { id: 'a', text: "Make a joke about the situation to break any tension.", textHi: "Situation pe joke maar ke tension break karo.", style: 'comedian' },
      { id: 'b', text: "Lean in slightly and enjoy the moment quietly.", textHi: "Thoda pass aao aur moment ko quietly enjoy karo.", style: 'soft-romantic' },
      { id: 'c', text: "Notice something specific — their perfume, a new bracelet, the way they sit.", textHi: "Kuch specific notice karo — perfume, naya bracelet, baithne ka style.", style: 'compliment-sniper' },
      { id: 'd', text: "Stay very still, hyper-aware of the distance, but don't move closer.", textHi: "Bilkul still raho, distance ka poora hosh hai, lekin paas mat jao.", style: 'shy-signal' },
      { id: 'e', text: "Make comfortable eye contact and smile like you know something.", textHi: "Comfortable eye contact karo aur aise smile karo jaise kuch jaante ho.", style: 'confident-charmer' },
      { id: 'f', text: "Say something completely random like 'If we were penguins, I'd give you the best pebble.'", textHi: "'Agar hum penguin hote, toh main tumhe sabse best pebble deta/deti.'", style: 'chaos-flirter' },
    ],
  },
  {
    id: 4,
    question: "Which text message sounds most like you?",
    questionHi: "Kaun sa message tumhare jaisa lagta hai?",
    options: [
      { id: 'a', text: "'I was going to be productive but then I remembered you exist.'", textHi: "'Productive hone wala tha lekin fir yaad aaya tum exist karte ho.'", style: 'comedian' },
      { id: 'b', text: "'I just wanted to say you've been on my mind all day.'", textHi: "'Bas yeh kehna tha ki poora din tumhare baare mein soch raha/rahi tha.'", style: 'soft-romantic' },
      { id: 'c', text: "'The way you explained that thing earlier was actually really impressive.'", textHi: "'Jis tarah tumne wo baat explain ki, woh actually bahut impressive tha.'", style: 'compliment-sniper' },
      { id: 'd', text: "You type 'I really like talking to you' but send 'haha cool' instead.", textHi: "'I really like talking to you' type karo lekin 'haha cool' bhej do.", style: 'shy-signal' },
      { id: 'e', text: "'I like the effect you have on my day. Just thought you should know.'", textHi: "'Tumhara mere din pe jo effect hai, woh tumhe pata hona chahiye.'", style: 'confident-charmer' },
      { id: 'f', text: "'Breaking news: Local person (you) caught being unreasonably attractive.'", textHi: "'Breaking news: Local person (tum) unreasonably attractive hone pe pakde gaye.'", style: 'chaos-flirter' },
    ],
  },
  {
    id: 5,
    question: "How do you usually show attraction?",
    questionHi: "Attraction usually kaise dikhate ho?",
    options: [
      { id: 'a', text: "Through shared jokes, memes, and making them laugh constantly.", textHi: "Jokes, memes, aur unhe lagatar hasaa ke.", style: 'comedian' },
      { id: 'b', text: "Through small gestures — remembering things, checking in, being thoughtful.", textHi: "Choti choti baaton se — yaad rakhna, check in karna, thoughtful hona.", style: 'soft-romantic' },
      { id: 'c', text: "By noticing and complimenting specific things others miss.", textHi: "Wo cheezein notice aur compliment karke jo aur log miss karte hain.", style: 'compliment-sniper' },
      { id: 'd', text: "By being extra available and attentive but never directly saying it.", textHi: "Extra available aur attentive hokar but seedha bol ke nahi.", style: 'shy-signal' },
      { id: 'e', text: "By being direct — telling them clearly that I find them attractive.", textHi: "Direct hokar — seedha bol dena ki tum attractive lagte ho.", style: 'confident-charmer' },
      { id: 'f', text: "By doing something completely unexpected and dramatic.", textHi: "Kuch completely unexpected aur dramatic karke.", style: 'chaos-flirter' },
    ],
  },
  {
    id: 6,
    question: "What kind of flirting makes you uncomfortable?",
    questionHi: "Kaisi flirting tumhe uncomfortable lagti hai?",
    options: [
      { id: 'a', text: "Anything too serious too fast. Keep it light!", textHi: "Kuch bhi jaldi se zyada serious. Light rakho!", style: 'comedian' },
      { id: 'b', text: "Sarcastic or cold flirting. I need warmth.", textHi: "Sarcastic ya cold flirting. Mujhe warmth chahiye.", style: 'soft-romantic' },
      { id: 'c', text: "Generic or lazy compliments. Be specific or don't bother.", textHi: "Generic ya lazy compliments. Specific bolo ya mat bolo.", style: 'compliment-sniper' },
      { id: 'd', text: "Very direct, public, or over-the-top attention.", textHi: "Bahut direct, public, ya over-the-top attention.", style: 'shy-signal' },
      { id: 'e', text: "Passive or indirect hints. Just say what you mean.", textHi: "Passive ya indirect hints. Seedha bolo jo kehna hai.", style: 'confident-charmer' },
      { id: 'f', text: "Boring, predictable, by-the-book romantic stuff.", textHi: "Boring, predictable, textbook romantic baatein.", style: 'chaos-flirter' },
    ],
  },
  {
    id: 7,
    question: "Which compliment would affect you the most?",
    questionHi: "Kaun sa compliment tumhe sabse zyada affect karega?",
    options: [
      { id: 'a', text: "'You are genuinely the funniest person I know.'", textHi: "'Tum sachchi mein sabse funny ho jo main jaanta/jaanti hoon.'", style: 'comedian' },
      { id: 'b', text: "'I feel safe and happy when I'm with you.'", textHi: "'Tumhare saath safe aur khush feel hota hai.'", style: 'soft-romantic' },
      { id: 'c', text: "'I noticed how carefully you did that. It was impressive.'", textHi: "'Tune kitne dhyaan se wo kiya, bahut impressive tha.'", style: 'compliment-sniper' },
      { id: 'd', text: "'I always notice when you walk into a room.'", textHi: "'Jab tum room mein aate/aati ho, mujhe hamesha pata chalta hai.'", style: 'shy-signal' },
      { id: 'e', text: "'You have this energy that just makes people pay attention.'", textHi: "'Tumhari ek aisi energy hai jo logon ka dhyaan kheench leti hai.'", style: 'confident-charmer' },
      { id: 'f', text: "'You are absolutely unhinged and I am here for it.'", textHi: "'Tum bilkul pagal ho aur mujhe bahut pasand hai.'", style: 'chaos-flirter' },
    ],
  },
  {
    id: 8,
    question: "Do you enjoy teasing or prefer sincere conversation?",
    questionHi: "Teasing pasand hai ya sincere conversation?",
    options: [
      { id: 'a', text: "Teasing is my love language. If I'm not roasting you, am I even interested?", textHi: "Teasing meri love language hai. Agar roast nahi kar raha toh interested hi nahi.", style: 'comedian' },
      { id: 'b', text: "Sincere conversation. Deep, honest, and emotionally connected.", textHi: "Sincere conversation. Deep, honest, aur emotionally connected.", style: 'soft-romantic' },
      { id: 'c', text: "A mix — tease about specifics, but mean the compliments.", textHi: "Mix — specific cheezon pe tease karo, lekin compliments dil se do.", style: 'compliment-sniper' },
      { id: 'd', text: "I'm better at sincere because teasing feels risky.", textHi: "Sincere mein better hoon kyunki teasing risky lagti hai.", style: 'shy-signal' },
      { id: 'e', text: "Both. I can tease confidently and be sincere when it matters.", textHi: "Dono. Confidently tease bhi kar sakta/sakti hoon aur sincere bhi.", style: 'confident-charmer' },
      { id: 'f', text: "I mix both in the same sentence and confuse everyone, including myself.", textHi: "Dono ek hi sentence mein mix karta/karti hoon aur sabko confuse karta/karti hoon.", style: 'chaos-flirter' },
    ],
  },
  {
    id: 9,
    question: "How direct do you like romantic communication to be?",
    questionHi: "Romantic communication kitni direct pasand hai?",
    options: [
      { id: 'a', text: "Wrapped in humour so neither of us has to be too vulnerable.", textHi: "Humour mein lapeti hui taki dono ko zyada vulnerable na hona pade.", style: 'comedian' },
      { id: 'b', text: "Gentle but clear. I like knowing where we stand.", textHi: "Gentle lekin clear. Mujhe pata hona chahiye hum kahan khade hain.", style: 'soft-romantic' },
      { id: 'c', text: "Specific. Don't just say you like me — tell me what and why.", textHi: "Specific. Sirf 'pasand ho' mat bolo — kya aur kyun bolo.", style: 'compliment-sniper' },
      { id: 'd', text: "Indirect. Let me feel it through actions, not big declarations.", textHi: "Indirect. Actions se feel hone do, bade declarations se nahi.", style: 'shy-signal' },
      { id: 'e', text: "Very direct. Say it clearly and own it.", textHi: "Bahut direct. Seedha bolo aur own karo.", style: 'confident-charmer' },
      { id: 'f', text: "I like surprises. Change the format every time.", textHi: "Surprises pasand hain. Har baar format change karo.", style: 'chaos-flirter' },
    ],
  },
  {
    id: 10,
    question: "What makes flirting feel natural to you?",
    questionHi: "Flirting kab natural lagti hai tumhe?",
    options: [
      { id: 'a', text: "When we're both laughing and the mood is light.", textHi: "Jab dono has rahe hain aur mood light hai.", style: 'comedian' },
      { id: 'b', text: "When there's genuine emotional connection and trust.", textHi: "Jab genuine emotional connection aur trust ho.", style: 'soft-romantic' },
      { id: 'c', text: "When the compliment is true and specific — not performative.", textHi: "Jab compliment sach ho aur specific — performative nahi.", style: 'compliment-sniper' },
      { id: 'd', text: "When I don't feel watched or pressured to perform.", textHi: "Jab mujhe dekha ya perform karne ka pressure nahi lage.", style: 'shy-signal' },
      { id: 'e', text: "When I feel confident enough to express without overthinking.", textHi: "Jab itna confident feel karu ki overthink na karu.", style: 'confident-charmer' },
      { id: 'f', text: "When it happens randomly and catches both of us off guard.", textHi: "Jab randomly ho aur dono ko off guard pakde.", style: 'chaos-flirter' },
    ],
  },
];

export interface FlirtingStyle {
  id: string;
  name: string;
  nameHi: string;
  emoji: string;
  description: string;
  descriptionHi: string;
  strengths: string[];
  mistakes: string[];
  bestMethods: string[];
  howToFlirtWithThem: string[];
}

export const flirtingStyles: FlirtingStyle[] = [
  {
    id: 'comedian',
    name: 'The Comedian',
    nameHi: 'The Comedian (Hasaane Wala)',
    emoji: '😂',
    description: 'Uses jokes, banter, memes, and playful teasing to show interest. Turns every interaction into a comedy bit.',
    descriptionHi: 'Jokes, banter, memes, aur teasing se interest dikhata hai. Har interaction comedy bit ban jaati hai.',
    strengths: ['Makes every conversation fun', 'Breaks awkward tension instantly', 'Creates memorable moments', 'Natural at banter'],
    mistakes: ['Hides real feelings behind jokes', 'Sometimes teases too hard', 'Struggles to be serious when needed', 'May deflect compliments with humour'],
    bestMethods: ['Callback humour from shared moments', 'Playful challenges', 'Funny nicknames', 'Meme-style compliments'],
    howToFlirtWithThem: ['Match their energy with banter', 'Laugh genuinely at their jokes', 'Surprise them with unexpected sincerity', 'Challenge them playfully'],
  },
  {
    id: 'soft-romantic',
    name: 'The Soft Romantic',
    nameHi: 'The Soft Romantic (Dil Ka Gehna)',
    emoji: '🥰',
    description: 'Uses sweet words, thoughtful gestures, and emotional warmth. Values depth over drama.',
    descriptionHi: 'Meethe shabd, sochi-samjhi gestures, aur emotional warmth. Drama se zyada depth pasand.',
    strengths: ['Makes partner feel truly valued', 'Remembers little details', 'Consistent and reliable affection', 'Emotionally intelligent'],
    mistakes: ['Can come across as too intense too fast', 'May overwhelm non-romantic partners', 'Sometimes forgets to keep it light', 'Might take rejection harder'],
    bestMethods: ['Thoughtful good morning messages', 'Remembering small preferences', 'Writing heartfelt notes', 'Quality time and attention'],
    howToFlirtWithThem: ['Be genuine — they detect fake instantly', 'Remember things they mentioned', 'Show consistency', 'Match their emotional openness gradually'],
  },
  {
    id: 'compliment-sniper',
    name: 'The Compliment Sniper',
    nameHi: 'The Compliment Sniper (Nishane Baaz)',
    emoji: '🎯',
    description: 'Notices small details and gives precise, targeted compliments. Quality over quantity.',
    descriptionHi: 'Choti details notice karta hai aur precise compliments deta hai. Quality over quantity.',
    strengths: ['Makes partner feel truly seen', 'Compliments land deeply', 'Notices what others miss', 'Excellent observer'],
    mistakes: ['May not compliment enough (waiting for the "perfect" one)', 'Can seem distant between compliments', 'Might over-analyse what to say', 'Sometimes forgets casual affection'],
    bestMethods: ['Specific appearance comments', 'Noticing changes and effort', 'Personality-based compliments', 'Observational humour'],
    howToFlirtWithThem: ['Give them specific compliments back', 'Acknowledge their observations', 'Ask their opinion on things', 'Show them you notice things too'],
  },
  {
    id: 'shy-signal',
    name: 'The Shy Signal Sender',
    nameHi: 'The Shy Signal Sender (Chhupe Rustom)',
    emoji: '👉👈',
    description: 'Flirts indirectly through attention, reactions, and small meaningful actions. Loud feelings, quiet expression.',
    descriptionHi: 'Indirectly flirt karta hai — attention, reactions, aur small actions se. Feelings loud hain, expression quiet.',
    strengths: ['Authentic and never performative', 'Actions speak volumes', 'Creates intrigue and anticipation', 'Very attentive listener'],
    mistakes: ['Partner may not realise they\'re being flirted with', 'May seem uninterested or cold', 'Missed moments due to hesitation', 'Struggles with direct expression'],
    bestMethods: ['Extended eye contact', 'Being extra helpful or attentive', 'Reacting enthusiastically to their content', 'Small gifts or gestures'],
    howToFlirtWithThem: ['Be patient and gentle', 'Create low-pressure environments', 'Notice their small signals', 'Make the first move sometimes', 'Don\'t tease them about being shy'],
  },
  {
    id: 'confident-charmer',
    name: 'The Confident Charmer',
    nameHi: 'The Confident Charmer (Dilbar Dilbar)',
    emoji: '😏',
    description: 'Uses direct but respectful expressions of attraction. Comfortable being clear about feelings.',
    descriptionHi: 'Direct lekin respectful tarike se attraction express karta hai. Feelings batane mein comfortable hai.',
    strengths: ['No ambiguity — partner always knows', 'Creates romantic tension naturally', 'Makes partner feel desired', 'Handles rejection gracefully'],
    mistakes: ['May come on too strong for shy partners', 'Might not read room correctly sometimes', 'Can seem overconfident', 'May need to calibrate intensity'],
    bestMethods: ['Direct compliments with eye contact', 'Clear expressions of interest', 'Confident physical presence', 'Straightforward romantic statements'],
    howToFlirtWithThem: ['Be equally direct — they respect clarity', 'Don\'t play games', 'Match their confidence', 'Express your attraction openly'],
  },
  {
    id: 'chaos-flirter',
    name: 'The Chaos Flirter',
    nameHi: 'The Chaos Flirter (Toofani Aashiq)',
    emoji: '🌪️',
    description: 'Uses random jokes, dramatic statements, and unpredictable energy. Every interaction is an adventure.',
    descriptionHi: 'Random jokes, dramatic statements, aur unpredictable energy. Har interaction ek adventure hai.',
    strengths: ['Never boring', 'Creates unforgettable moments', 'Naturally entertaining', 'Keeps partner guessing (in a good way)'],
    mistakes: ['Timing can be off', 'May confuse sincerity with performance', 'Partner might not know when they\'re serious', 'Can accidentally cross lines with randomness'],
    bestMethods: ['Unexpected compliments', 'Dramatic declarations', 'Creative date ideas', 'Over-the-top reactions to small things'],
    howToFlirtWithThem: ['Embrace the chaos — go along with it', 'Surprise them back', 'Anchor them with occasional sincerity', 'Laugh with them, not at them'],
  },
];
