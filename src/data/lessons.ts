export interface Lesson {
  id: string;
  level: number;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  icon: string;
  color: string;
  pointsReward: number;
  completionMessage: string;
  completionMessageHi: string;
  sections: LessonSection[];
  quiz: LessonQuiz[];
  challenge: LessonChallenge;
  reflection: string;
  reflectionHi: string;
}

export interface LessonSection {
  title: string;
  titleHi: string;
  content: string;
  contentHi: string;
  examples?: { label: string; text: string; textHi: string; type: 'good' | 'bad' | 'better' | 'playful' | 'cute' }[];
  whyItWorks?: string;
  whyItWorksHi?: string;
}

export interface LessonQuiz {
  question: string;
  questionHi: string;
  options: { text: string; textHi: string; correct: boolean; feedback: string; feedbackHi: string }[];
}

export interface LessonChallenge {
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  timeMinutes: number;
  points: number;
}

export const lessons: Lesson[] = [
  {
    id: 'from-bro-to-hello',
    level: 1,
    title: 'From "Bro" to "Hello, Beautiful"',
    titleHi: '"Bro" se "Hello, Beautiful" Tak',
    subtitle: 'Basic warmth and showing genuine interest',
    subtitleHi: 'Basic warmth aur genuine interest dikhana',
    icon: '👋',
    color: 'from-pink-400 to-peach-400',
    pointsReward: 50,
    completionMessage: "You've taken your first step from platonic zombie to someone with romantic potential. Your ancestors would be proud. Maybe.",
    completionMessageHi: "Platonic zombie se romantic potential wale insaan mein pehla kadam rakh liya. Ancestors proud honge. Shayad.",
    sections: [
      {
        title: 'The Problem',
        titleHi: 'Problem Kya Hai',
        content: 'You like this person. They like you. But somehow every conversation sounds like two customer service agents being polite to each other. Or worse — two bros who share memes and say "nice" a lot.',
        contentHi: 'Tumhe yeh insaan pasand hai. Unhe tum pasand ho. Lekin har conversation aise lagti hai jaise do customer service agents polite ho rahe hain. Ya worse — do bros jo memes share karte hain aur "nice" bolte hain.',
        whyItWorks: 'Warmth signals interest. When you shift from neutral to warm, the other person feels noticed and valued — not just tolerated.',
        whyItWorksHi: 'Warmth interest signal karti hai. Jab tum neutral se warm hote ho, saamne wale ko lagta hai ki unhe notice kiya ja raha hai — sirf tolerate nahi.',
      },
      {
        title: 'How to Add Warmth',
        titleHi: 'Warmth Kaise Laayein',
        content: 'Start by upgrading your greetings, reactions, and everyday responses. The difference between "hey" and "hey, I was just thinking about you" is the difference between friendship and flirting.',
        contentHi: 'Apne greetings, reactions, aur daily responses upgrade karo. "Hey" aur "hey, abhi tumhare baare mein soch raha tha" mein fark hai — friendship aur flirting ka.',
        examples: [
          { label: 'Generic', text: 'Hey', textHi: 'Hey', type: 'bad' },
          { label: 'Better', text: 'Hey you. How\'s my favourite person doing?', textHi: 'Hey tum. Mera favourite insaan kaisa hai?', type: 'better' },
          { label: 'Generic', text: 'Good morning', textHi: 'Good morning', type: 'bad' },
          { label: 'Warm', text: 'Good morning! I hope your day is as great as your smile.', textHi: 'Good morning! Umeed hai tumhara din tumhari smile jitna great ho.', type: 'good' },
          { label: 'Generic', text: 'Okay, bye', textHi: 'Okay, bye', type: 'bad' },
          { label: 'Playful', text: 'Leaving already? My day just got slightly less interesting.', textHi: 'Ja rahe ho? Mera din thoda kam interesting ho gaya.', type: 'playful' },
        ],
      },
      {
        title: 'Use Their Name',
        titleHi: 'Unka Naam Use Karo',
        content: 'People love hearing their own name. It creates an instant personal connection. Drop it naturally into messages and conversations.',
        contentHi: 'Logon ko apna naam sunna pasand hai. Instant personal connection banti hai. Messages aur conversations mein naturally use karo.',
        examples: [
          { label: 'Generic', text: 'That was funny', textHi: 'Wo funny tha', type: 'bad' },
          { label: 'Personal', text: 'That was so you. Nobody says things like that.', textHi: 'Wo bilkul tumhari style thi. Koi aisa nahi bolta.', type: 'good' },
        ],
        whyItWorks: 'Using someone\'s name activates their attention and creates a sense of intimacy. It says: I see you specifically, not just anyone.',
        whyItWorksHi: 'Naam use karne se attention activate hota hai aur intimacy feel hoti hai. Yeh kehta hai: main tumhe specifically dekh raha hoon.',
      },
      {
        title: 'Show Genuine Interest',
        titleHi: 'Genuine Interest Dikhao',
        content: 'Ask questions that show you actually care about their answers. Follow up. Remember things. The bare minimum of flirting is actually paying attention.',
        contentHi: 'Aise questions pucho jo dikhayein ki tumhe unke jawab mein sachchi dil se interest hai. Follow up karo. Cheezein yaad rakho.',
        examples: [
          { label: 'Lazy', text: 'How was your day?', textHi: 'Din kaisa tha?', type: 'bad' },
          { label: 'Interested', text: 'Did that meeting you were stressed about go okay? I was rooting for you.', textHi: 'Wo meeting jiske liye stressed the, kaisi gayi? Main tumhare liye root kar raha tha.', type: 'good' },
          { label: 'Cute', text: 'Tell me something that made you smile today. I\'m collecting data on your happiness.', textHi: 'Aaj kya cheez ne tumhe smile karwaya? Main tumhari happiness ka data collect kar raha hoon.', type: 'cute' },
        ],
      },
    ],
    quiz: [
      {
        question: 'Which greeting is warmer?',
        questionHi: 'Kaun sa greeting zyada warm hai?',
        options: [
          { text: 'Hey', textHi: 'Hey', correct: false, feedback: 'Too neutral — this could be for anyone.', feedbackHi: 'Bahut neutral — yeh toh kisi ko bhi bol sakte ho.' },
          { text: 'Hey! I was hoping I\'d hear from you today.', textHi: 'Hey! Mujhe umeed thi aaj tumse baat hogi.', correct: true, feedback: 'This shows specific interest and makes them feel wanted.', feedbackHi: 'Yeh specific interest dikhata hai aur unhe wanted feel karata hai.' },
        ],
      },
      {
        question: 'Your partner tells you about their hobby. What do you say?',
        questionHi: 'Partner ne apni hobby batai. Kya bologi/bologe?',
        options: [
          { text: 'Cool', textHi: 'Cool', correct: false, feedback: '"Cool" is the autopilot of conversation. You can do better.', feedbackHi: '"Cool" conversation ka autopilot hai. Better kar sakte ho.' },
          { text: 'Wait, really? Tell me more — when did you start?', textHi: 'Sach mein? Aur batao — kab shuru kiya?', correct: true, feedback: 'Curiosity is romantic. You just made them feel interesting.', feedbackHi: 'Curiosity romantic hai. Tumne unhe interesting feel karwaya.' },
        ],
      },
    ],
    challenge: {
      title: 'The Warm Upgrade',
      titleHi: 'Warm Upgrade Challenge',
      description: 'Send your partner a greeting today that is warmer than your usual. No "hey" or "hi" allowed. Make it personal.',
      descriptionHi: 'Aaj partner ko usual se warm greeting bhejo. "Hey" ya "hi" allowed nahi. Personal banao.',
      difficulty: 'Easy',
      timeMinutes: 2,
      points: 25,
    },
    reflection: 'Think about the last 5 messages you sent your partner. How many of them showed genuine warmth vs just being functional?',
    reflectionHi: 'Apne last 5 messages soch jo partner ko bheje. Kitne mein genuine warmth thi aur kitne sirf functional the?',
  },
  {
    id: 'compliments-that-land',
    level: 2,
    title: 'Compliments That Actually Land',
    titleHi: 'Compliments Jo Sachchi Mein Kaam Karein',
    subtitle: 'How to give specific, genuine compliments that make hearts skip',
    subtitleHi: 'Specific aur genuine compliments kaise dein jo dil pe lag jaayein',
    icon: '💝',
    color: 'from-plum-400 to-pink-400',
    pointsReward: 75,
    completionMessage: "Your compliment game just went from 'nice pic 👍' to poetry-level precision. The world isn't ready.",
    completionMessageHi: "'Nice pic 👍' se poetry-level precision tak aa gaye. Duniya tayyar nahi hai.",
    sections: [
      {
        title: 'Why Most Compliments Fail',
        titleHi: 'Zyaadatar Compliments Kyun Fail Hote Hain',
        content: 'Generic compliments feel like auto-generated messages. "You look nice" could be said by anyone to anyone. It doesn\'t make the person feel specifically seen or appreciated.',
        contentHi: 'Generic compliments auto-generated messages lagti hain. "Ache lag rahe ho" koi bhi kisi ko bhi bol sakta hai. Insaan ko specifically seen feel nahi hota.',
        examples: [
          { label: 'Generic', text: 'You look nice.', textHi: 'Ache lag rahe ho.', type: 'bad' },
          { label: 'Generic', text: 'You\'re hot.', textHi: 'Tum hot ho.', type: 'bad' },
          { label: 'Generic', text: 'Good pic.', textHi: 'Achi photo.', type: 'bad' },
        ],
        whyItWorks: 'Specificity creates emotional impact. When you notice a detail, you\'re telling the person: I pay attention to you. I see things about you that others don\'t.',
        whyItWorksHi: 'Specificity emotional impact create karti hai. Jab tum detail notice karte ho, tum keh rahe ho: main tumpe dhyan deta hoon. Main tumhare baare mein wo cheezein dekhta hoon jo aur nahi dekhte.',
      },
      {
        title: 'The Compliment Formula',
        titleHi: 'Compliment Ka Formula',
        content: 'Great compliments follow a simple pattern: Specific detail + genuine reaction + personal meaning. You notice something real, react honestly, and connect it to how you feel.',
        contentHi: 'Ache compliments ek simple pattern follow karte hain: Specific detail + genuine reaction + personal meaning.',
        examples: [
          { label: 'Appearance', text: 'That colour looks ridiculously good on you. Like, unfairly good.', textHi: 'Yeh colour tumpe ridiculously acha lag raha hai. Unfairly acha.', type: 'good' },
          { label: 'Personality', text: 'I love how your whole face changes when you get genuinely excited about something.', textHi: 'Mujhe bahut pasand hai jab tum genuinely excited hote ho toh tumhara poora chehra badal jaata hai.', type: 'good' },
          { label: 'Playful', text: 'Please stop looking this good. I am trying to behave normally.', textHi: 'Itna acha dikhna band karo please. Main normally behave karne ki koshish kar raha hoon.', type: 'playful' },
          { label: 'Cute', text: 'You looked so peaceful today that I forgot the sentence I was about to say.', textHi: 'Aaj tum itne peaceful lag rahe the ki jo sentence bolne wala tha wo bhool gaya.', type: 'cute' },
          { label: 'Intelligence', text: 'The way you break down complex things so clearly is genuinely attractive.', textHi: 'Jis tarah tum complex cheezein simply explain karte ho, woh genuinely attractive hai.', type: 'good' },
          { label: 'Effort', text: 'I noticed you put extra effort today. It shows, and it looks amazing.', textHi: 'Maine notice kiya aaj extra effort lagaya hai. Dikh raha hai, aur amazing lag raha hai.', type: 'good' },
        ],
      },
      {
        title: 'Compliment Categories',
        titleHi: 'Compliment Categories',
        content: 'Great compliments go beyond appearance. Here are categories to explore:',
        contentHi: 'Ache compliments appearance se aage jaate hain. Yeh categories explore karo:',
        examples: [
          { label: 'Style', text: 'Your sense of style genuinely impresses me. You always look put together without trying too hard.', textHi: 'Tumhari style sense genuinely impress karti hai. Bina zyada try kiye hamesha put together lagte ho.', type: 'good' },
          { label: 'Humour', text: 'You are the only person who can make me laugh mid-argument. That\'s a superpower.', textHi: 'Tum akele insaan ho jo mujhe argument ke beech mein bhi hasa sakte ho. Superpower hai yeh.', type: 'good' },
          { label: 'Voice', text: 'Your voice does this thing when you\'re excited and honestly, I could listen to it forever.', textHi: 'Tumhari voice jab excited hote ho toh kuch alag karti hai aur honestly, main forever sun sakta hoon.', type: 'good' },
          { label: 'Small habits', text: 'I love how you always check if I\'ve eaten. It\'s small but it makes me feel cared for.', textHi: 'Mujhe pasand hai ki tum hamesha puchte ho maine khana khaya ya nahi. Chota hai lekin cared feel hota hai.', type: 'cute' },
        ],
      },
      {
        title: 'Timing Matters',
        titleHi: 'Timing Matters',
        content: 'A compliment at the right moment hits different. Don\'t save them all for special occasions — the best compliments are random, unexpected, and genuine.',
        contentHi: 'Sahi waqt pe compliment alag hit karta hai. Special occasions ke liye mat bachao — best compliments random, unexpected, aur genuine hote hain.',
        examples: [
          { label: 'Random', text: 'I was just sitting here working and thought: I\'m lucky I get to talk to you every day.', textHi: 'Abhi yahan kaam kar raha tha aur socha: lucky hoon ki tum se roz baat hoti hai.', type: 'cute' },
          { label: 'After effort', text: 'I know that presentation stressed you out, but you absolutely killed it. I\'m proud of you.', textHi: 'Pata hai wo presentation stressful thi, lekin tumne bilkul kill kiya. Proud hoon.', type: 'good' },
        ],
      },
    ],
    quiz: [
      {
        question: 'Which compliment is more specific?',
        questionHi: 'Kaun sa compliment zyada specific hai?',
        options: [
          { text: 'You look pretty today.', textHi: 'Aaj sundar lag rahe ho.', correct: false, feedback: 'This is generic. "Pretty" could mean anything.', feedbackHi: 'Yeh generic hai. "Sundar" ka matlab kuch bhi ho sakta hai.' },
          { text: 'That shade of blue makes your eyes look incredible.', textHi: 'Blue ka yeh shade tumhari eyes incredible bana raha hai.', correct: true, feedback: 'Specific detail + honest reaction = compliment that actually lands.', feedbackHi: 'Specific detail + honest reaction = compliment jo sachchi mein lagta hai.' },
        ],
      },
      {
        question: 'When is the best time to give a compliment?',
        questionHi: 'Compliment dene ka sabse acha waqt kab hai?',
        options: [
          { text: 'Only on special occasions like birthdays.', textHi: 'Sirf special occasions pe jaise birthday.', correct: false, feedback: 'Waiting for occasions means your partner rarely feels appreciated.', feedbackHi: 'Occasions ka wait matlab partner ko rarely appreciated feel hota hai.' },
          { text: 'Randomly, when you genuinely notice something.', textHi: 'Randomly, jab genuinely kuch notice karo.', correct: true, feedback: 'Random genuine compliments feel the most authentic and surprising.', feedbackHi: 'Random genuine compliments sabse authentic aur surprising lagte hain.' },
        ],
      },
    ],
    challenge: {
      title: 'The Specific Compliment',
      titleHi: 'Specific Compliment Challenge',
      description: 'Give your partner one compliment today that is NOT about their appearance. Notice something about their personality, effort, humour, or a small habit.',
      descriptionHi: 'Aaj partner ko ek aisa compliment do jo appearance ke baare mein NA ho. Personality, effort, humour, ya koi choti habit notice karo.',
      difficulty: 'Easy',
      timeMinutes: 2,
      points: 30,
    },
    reflection: 'When was the last time someone gave you a really specific compliment? How did it make you feel compared to a generic one?',
    reflectionHi: 'Last kab kisine tumhe really specific compliment diya tha? Generic compliment ke comparison mein kaisa laga?',
  },
  {
    id: 'playful-banter',
    level: 3,
    title: 'Playful Banter Without Starting a War',
    titleHi: 'Playful Banter Bina Ladai Ke',
    subtitle: 'How to tease affectionately without crossing lines',
    subtitleHi: 'Pyaar se tease kaise karein bina lines cross kiye',
    icon: '⚔️',
    color: 'from-lavender-400 to-plum-400',
    pointsReward: 75,
    completionMessage: "You've mastered the art of verbal sparring without emotional casualties. Sun Tzu would be impressed. Your partner might pretend they're not.",
    completionMessageHi: "Verbal sparring master ho gaye bina emotional casualties ke. Sun Tzu impressed hoga. Partner pretend karenge ki nahi hain.",
    sections: [
      {
        title: 'The Golden Rule of Teasing',
        titleHi: 'Teasing Ka Golden Rule',
        content: 'Teasing should make the person smile, not question the relationship. The goal is a laugh and a playful eye-roll — never hurt feelings.',
        contentHi: 'Teasing se insaan smile kare, relationship question na kare. Goal hai hassi aur playful eye-roll — kabhi hurt feelings nahi.',
        whyItWorks: 'Playful teasing creates a shared private world. It signals comfort, trust, and affection. It says: I know you well enough to joke around, and I trust you to know I mean it lovingly.',
        whyItWorksHi: 'Playful teasing ek shared private world create karti hai. Comfort, trust, aur affection signal karti hai.',
      },
      {
        title: 'What to Tease (Safe Zones)',
        titleHi: 'Kya Tease Karein (Safe Zones)',
        content: 'Tease habits, harmless quirks, funny moments, and shared situations. These are things you both can laugh about.',
        contentHi: 'Habits, harmless quirks, funny moments, aur shared situations pe tease karo. Yeh wo cheezein hain jinpe dono has sakte hain.',
        examples: [
          { label: 'Good', text: 'You have the confidence of someone who definitely did not read the instructions.', textHi: 'Tumhare andar uska confidence hai jisne definitely instructions nahi padhe.', type: 'good' },
          { label: 'Cute', text: 'I would argue with you, but watching you confidently be wrong is adorable.', textHi: 'Main argue karta lekin tumhe confidently galat hote dekhna adorable hai.', type: 'cute' },
          { label: 'Playful', text: 'Oh, you think you\'re funny? That\'s cute. Wrong, but cute.', textHi: 'Oh, tumhe lagta hai tum funny ho? Cute hai. Galat hai, lekin cute.', type: 'playful' },
          { label: 'Affectionate', text: 'You\'re lucky you\'re this cute, because your cooking is a war crime.', textHi: 'Lucky ho itne cute ho, kyunki tumhari cooking war crime hai.', type: 'playful' },
        ],
      },
      {
        title: 'What NEVER to Tease (No-Go Zones)',
        titleHi: 'Kya KABHI Tease Na Karein (No-Go Zones)',
        content: 'Never tease insecurities, trauma, body features they\'re sensitive about, family issues, career failures, or anything they\'ve told you in confidence.',
        contentHi: 'Kabhi insecurities, trauma, sensitive body features, family issues, career failures, ya jo confidence mein bataya ho — unhe tease mat karo.',
        examples: [
          { label: 'Bad', text: 'You\'re so dumb.', textHi: 'Tum bahut dumb ho.', type: 'bad' },
          { label: 'Bad', text: 'You always mess things up.', textHi: 'Tum hamesha cheezein mess karte ho.', type: 'bad' },
          { label: 'Bad', text: 'Why do you always cry about everything?', textHi: 'Har cheez pe kyun rote ho?', type: 'bad' },
        ],
        whyItWorks: 'The line between teasing and hurting is about target selection and tone. Tease the situation, not the person\'s identity or insecurities.',
        whyItWorksHi: 'Teasing aur hurting ke beech ka fark target selection aur tone ka hai. Situation tease karo, insaan ki identity ya insecurities nahi.',
      },
      {
        title: 'The Recovery Move',
        titleHi: 'Recovery Move',
        content: 'If a tease lands wrong, don\'t double down. Acknowledge it, be warm, and show you care more about their feelings than being right or funny.',
        contentHi: 'Agar tease galat lage, toh double down mat karo. Acknowledge karo, warm raho, aur dikhao ki unki feelings tumhare liye right ya funny hone se zyada matter karti hain.',
        examples: [
          { label: 'Recovery', text: 'Hey, I was just playing. You know I think you\'re amazing, right?', textHi: 'Hey, mazak kar raha tha. Tumhe pata hai main tumhe amazing maanta hoon, right?', type: 'good' },
          { label: 'Better', text: 'That came out wrong. What I meant was — you\'re so good at this that it\'s fun to challenge you.', textHi: 'Wo galat nikla. Kehna chahta tha — tum itne ache ho ki challenge karna fun hai.', type: 'better' },
        ],
      },
    ],
    quiz: [
      {
        question: 'Which tease is playful and which crosses a line?',
        questionHi: 'Kaun si tease playful hai aur kaun si line cross karti hai?',
        options: [
          { text: '"You\'re lucky you\'re cute because your sense of direction is hilariously bad."', textHi: '"Lucky ho cute ho kyunki tumhara sense of direction hilariously bad hai."', correct: true, feedback: 'This teases a harmless quirk while also complimenting them. Perfect balance!', feedbackHi: 'Harmless quirk tease ho rahi hai aur saath mein compliment bhi. Perfect balance!' },
          { text: '"No wonder you can\'t do anything right."', textHi: '"Tab toh koi kaam dhang se nahi kar sakte."', correct: false, feedback: 'This attacks their competence and self-worth. This is an insult, not a tease.', feedbackHi: 'Yeh unki competence aur self-worth pe attack hai. Insult hai, tease nahi.' },
        ],
      },
    ],
    challenge: {
      title: 'The Affectionate Tease',
      titleHi: 'Affectionate Tease Challenge',
      description: 'Tease your partner about a harmless quirk today — but end the tease with a compliment or something sweet. The sandwich method: sweet + tease + sweet.',
      descriptionHi: 'Aaj partner ko ek harmless quirk pe tease karo — lekin tease ke end mein compliment ya kuch sweet bolo. Sandwich method: sweet + tease + sweet.',
      difficulty: 'Medium',
      timeMinutes: 3,
      points: 35,
    },
    reflection: 'Has your partner ever teased you about something that actually hurt? What was different about that tease compared to ones that made you laugh?',
    reflectionHi: 'Kya partner ne kabhi aise tease kiya hai jo actually hurt kiya? Wo tease aur jo hasne wali teasing hoti hai, unmein kya fark tha?',
  },
  {
    id: 'text-flirting',
    level: 4,
    title: 'Text Flirting Without Cringing',
    titleHi: 'Text Flirting Bina Cringe Ke',
    subtitle: 'Timing, tone, emojis, callbacks, and follow-ups',
    subtitleHi: 'Timing, tone, emojis, callbacks, aur follow-ups',
    icon: '💬',
    color: 'from-peach-400 to-warmred-400',
    pointsReward: 100,
    completionMessage: "Your texting just leveled up from 'delivery report' energy to 'they're smiling at their phone' energy.",
    completionMessageHi: "Texting 'delivery report' energy se 'phone dekh ke smile kar rahe hain' energy tak pahunch gayi.",
    sections: [
      {
        title: 'The Text Flirting Progression',
        titleHi: 'Text Flirting Ka Progression',
        content: 'Great text flirting follows a natural escalation: Observation → Playful comment → Personal connection → Small escalation.',
        contentHi: 'Achi text flirting ek natural escalation follow karti hai: Observation → Playful comment → Personal connection → Small escalation.',
        examples: [
          { label: 'Step 1', text: 'You looked very focused today.', textHi: 'Aaj bahut focused lag rahe the.', type: 'good' },
          { label: 'Step 2', text: 'Almost suspiciously focused.', textHi: 'Almost suspiciously focused.', type: 'playful' },
          { label: 'Step 3', text: 'I was trying not to distract you.', textHi: 'Main tumhe distract na karun isliye try kar raha tha.', type: 'cute' },
          { label: 'Step 4', text: 'Although distracting you sounds fun.', textHi: 'Although distract karna fun lagta hai.', type: 'playful' },
        ],
      },
      {
        title: 'Callback Flirting',
        titleHi: 'Callback Flirting',
        content: 'Bring back something funny or cute from an earlier conversation. This shows you remember and care.',
        contentHi: 'Pehle ki conversation se kuch funny ya cute wapas lao. Yeh dikhata hai ki tumhe yaad hai aur care karte ho.',
        examples: [
          { label: 'Callback', text: 'Did you finally complete that task, or are we continuing your award-winning procrastination performance?', textHi: 'Wo task complete kiya ya apni award-winning procrastination performance continue hai?', type: 'playful' },
          { label: 'Callback', text: 'Remember when you said you don\'t get nervous? Your face at that restaurant said otherwise 😄', textHi: 'Yaad hai jab bola tha nervous nahi hote? Restaurant mein tumhara chehra kuch aur keh raha tha 😄', type: 'cute' },
        ],
      },
      {
        title: 'Responding to Compliments',
        titleHi: 'Compliments Ka Reply',
        content: 'Instead of replying "Thanks" or "No I don\'t" to a compliment, try these:',
        contentHi: '"Thanks" ya "Nahi yaar" bolne ki jagah yeh try karo:',
        examples: [
          { label: 'Playful', text: 'Keep talking. Your opinions are suddenly very intelligent.', textHi: 'Bolte raho. Tumhari opinions suddenly bahut intelligent hain.', type: 'playful' },
          { label: 'Smooth', text: 'That was smooth. Have you been practising?', textHi: 'Smooth tha. Practice kiya hai kya?', type: 'good' },
          { label: 'Flirty', text: 'Careful, I might start believing you.', textHi: 'Sambhal ke, main believe karna shuru kar dunga.', type: 'cute' },
          { label: 'Bold', text: 'You\'re making it difficult for me to act normal.', textHi: 'Tum mere liye normal act karna mushkil bana rahe ho.', type: 'playful' },
        ],
      },
      {
        title: 'Message Types',
        titleHi: 'Message Types',
        content: 'Different moments call for different energy:',
        contentHi: 'Alag moments mein alag energy chahiye:',
        examples: [
          { label: 'Good morning', text: 'Good morning. First thought of the day: you. Second thought: coffee. You\'re winning.', textHi: 'Good morning. Din ka pehla thought: tum. Doosra: coffee. Tum jeet rahe ho.', type: 'cute' },
          { label: 'Good night', text: 'Good night. Try not to miss me too dramatically.', textHi: 'Good night. Zyada dramatically miss mat karna.', type: 'playful' },
          { label: 'After a date', text: 'I had a great time today. My cheeks hurt from smiling. Sending you the medical bill.', textHi: 'Aaj bahut acha time tha. Smile karte karte galon mein dard ho gaya. Medical bill bhej raha hoon.', type: 'playful' },
          { label: 'Random afternoon', text: 'I had a productive day until you appeared in my thoughts without an appointment.', textHi: 'Productive din tha jab tak tum bina appointment ke mere thoughts mein aa gaye.', type: 'cute' },
          { label: 'Responding to selfie', text: 'I need visual confirmation that you\'re still as cute as I remember. Confirmed.', textHi: 'Visual confirmation chahiye thi ki abhi bhi utne cute ho. Confirmed.', type: 'playful' },
        ],
      },
    ],
    quiz: [
      {
        question: 'What makes callback flirting effective?',
        questionHi: 'Callback flirting effective kyun hoti hai?',
        options: [
          { text: 'It shows you remember shared moments and pay attention.', textHi: 'Yeh dikhata hai ki shared moments yaad hain aur dhyan dete ho.', correct: true, feedback: 'Exactly! Memory + attention = the foundation of real flirting.', feedbackHi: 'Bilkul! Memory + attention = asli flirting ki foundation.' },
          { text: 'It\'s a way to bring up old arguments.', textHi: 'Purane arguments laane ka tarika hai.', correct: false, feedback: 'No! Callbacks are about positive shared memories, not fights.', feedbackHi: 'Nahi! Callbacks positive shared memories ke baare mein hain, fights nahi.' },
        ],
      },
    ],
    challenge: {
      title: 'The Callback Text',
      titleHi: 'Callback Text Challenge',
      description: 'Send your partner a message that references something funny or cute from a past conversation. Show them you remember.',
      descriptionHi: 'Partner ko ek aisa message bhejo jo past conversation se kuch funny ya cute reference kare. Dikhao ki yaad hai.',
      difficulty: 'Medium',
      timeMinutes: 3,
      points: 40,
    },
    reflection: 'Look at your last 10 messages to your partner. How many could be classified as flirty vs purely functional?',
    reflectionHi: 'Apne partner ko bheje last 10 messages dekho. Kitne flirty the aur kitne purely functional?',
  },
  {
    id: 'body-language',
    level: 5,
    title: 'Body Language for Shy People',
    titleHi: 'Shy Logon Ke Liye Body Language',
    subtitle: 'Eye contact, smiling, proximity, and attention',
    subtitleHi: 'Eye contact, smile, proximity, aur attention',
    icon: '👀',
    color: 'from-pink-400 to-lavender-400',
    pointsReward: 100,
    completionMessage: "Your body language just upgraded from 'emotionally unavailable statue' to 'warm human with functioning eye contact.'",
    completionMessageHi: "Body language 'emotionally unavailable statue' se 'warm human with eye contact' tak upgrade ho gayi.",
    sections: [
      {
        title: 'Why Body Language Matters',
        titleHi: 'Body Language Kyun Important Hai',
        content: 'Research shows that over 50% of communication is non-verbal. You can say all the right words, but if your body says "I\'d rather be elsewhere," the message doesn\'t land.',
        contentHi: '50% se zyada communication non-verbal hoti hai. Sahi shabd bol sakte ho, lekin agar body keh rahi hai "main kahin aur hona chahta hoon," toh message land nahi hoga.',
      },
      {
        title: 'Comfortable Eye Contact',
        titleHi: 'Comfortable Eye Contact',
        content: 'Don\'t stare like you\'re trying to read their soul through their forehead. Hold eye contact for 3-5 seconds, then look away naturally. Smile while you do it.',
        contentHi: 'Aise mat ghuro jaise mathe se soul padhne ki koshish ho. 3-5 seconds eye contact rakho, fir naturally nazar hatao. Smile karo saath mein.',
      },
      {
        title: 'The Power of Genuine Smiling',
        titleHi: 'Genuine Smile Ki Power',
        content: 'A real smile uses your whole face — especially the corners of your eyes. Practice smiling when you see your partner. Let them see that their presence makes you happy.',
        contentHi: 'Real smile poore chehre se aati hai — khaas kar aankhon ke corners se. Partner ko dekh ke smile karna practice karo. Unhe dikhne do ki unki presence tumhe khush karti hai.',
      },
    ],
    quiz: [
      {
        question: 'What\'s the ideal eye contact duration when flirting?',
        questionHi: 'Flirting ke dauran ideal eye contact duration kya hai?',
        options: [
          { text: '3-5 seconds with natural breaks and a smile', textHi: '3-5 seconds natural breaks aur smile ke saath', correct: true, feedback: 'Perfect! Long enough to show interest, short enough to not be creepy.', feedbackHi: 'Perfect! Interest dikhane ke liye kaafi lamba, creepy na hone ke liye kaafi chota.' },
          { text: 'As long as possible without blinking', textHi: 'Jitna ho sake bina palak jhapkaye', correct: false, feedback: 'That\'s a staring contest, not flirting. Blink. Please.', feedbackHi: 'Wo staring contest hai, flirting nahi. Palak jhapko. Please.' },
        ],
      },
    ],
    challenge: {
      title: 'The Eye Contact Challenge',
      titleHi: 'Eye Contact Challenge',
      description: 'Look at each other for 10 seconds without speaking. No laughing (if possible). Notice what you feel.',
      descriptionHi: '10 second tak ek dusre ko dekho bina bole. Hasi mat aaye (agar possible ho). Notice karo kya feel ho raha hai.',
      difficulty: 'Medium',
      timeMinutes: 1,
      points: 40,
    },
    reflection: 'When your partner looks at you, do you hold their gaze or look away? What would change if you held it one second longer?',
    reflectionHi: 'Jab partner tumhe dekhta hai, gaze hold karte ho ya dur dekhte ho? Ek second aur hold karte toh kya badalta?',
  },
  {
    id: 'building-tension',
    level: 6,
    title: 'Building Romantic Tension',
    titleHi: 'Romantic Tension Build Karna',
    subtitle: 'Pauses, anticipation, inside jokes, and subtle attraction',
    subtitleHi: 'Pauses, anticipation, inside jokes, aur subtle attraction',
    icon: '🔥',
    color: 'from-warmred-400 to-plum-500',
    pointsReward: 125,
    completionMessage: "You now understand that sometimes the most romantic thing is a well-timed pause. The tension is palpable. The vibe is immaculate.",
    completionMessageHi: "Ab samajh gaye ki kabhi sabse romantic cheez ek well-timed pause hota hai. Tension palpable hai. Vibe immaculate hai.",
    sections: [
      {
        title: 'What is Romantic Tension?',
        titleHi: 'Romantic Tension Kya Hai?',
        content: 'Romantic tension is that delicious feeling of anticipation — the almost-but-not-yet. It\'s what makes someone\'s heart beat faster, and it\'s built through small, intentional moments.',
        contentHi: 'Romantic tension wo masaledaar anticipation hai — almost-lekin-abhi-nahi. Yeh dil ki dhadkan tez karti hai, aur choti, intentional moments se banti hai.',
      },
      {
        title: 'The Art of the Pause',
        titleHi: 'Pause Ki Kala',
        content: 'Don\'t rush to fill every silence. A meaningful look, a half-smile, or a "I was going to say something but... never mind" creates intrigue.',
        contentHi: 'Har silence fill karne ki jaldi mat karo. Ek meaningful look, half-smile, ya "kuch kehne wala tha lekin... chhodo" intrigue create karta hai.',
        examples: [
          { label: 'Text', text: 'I had a thought about you but I\'ll tell you later... 😏', textHi: 'Tumhare baare mein ek thought aaya lekin baad mein bataunga... 😏', type: 'playful' },
          { label: 'In person', text: '*Looks at them, smiles, looks away* "What?" "Nothing. You just looked... really nice just now."', textHi: '*Dekha, smile kiya, nazar hatai* "Kya?" "Kuch nahi. Tum abhi... bahut ache lag rahe the."', type: 'cute' },
        ],
      },
    ],
    quiz: [
      {
        question: 'What builds romantic tension most effectively?',
        questionHi: 'Romantic tension sabse effectively kya build karta hai?',
        options: [
          { text: 'Anticipation and well-timed pauses', textHi: 'Anticipation aur well-timed pauses', correct: true, feedback: 'Yes! The "almost" is often more exciting than the "already."', feedbackHi: 'Haan! "Almost" aksar "already" se zyada exciting hota hai.' },
          { text: 'Constantly telling them you like them', textHi: 'Baar baar bolna ki pasand ho', correct: false, feedback: 'Repetition without variation kills tension. Quality over quantity.', feedbackHi: 'Bina variation ke repetition tension maarta hai. Quality over quantity.' },
        ],
      },
    ],
    challenge: {
      title: 'The Intentional Pause',
      titleHi: 'Intentional Pause Challenge',
      description: 'During your next conversation, pause for 2-3 seconds after your partner says something sweet. Make eye contact. Then respond.',
      descriptionHi: 'Agle conversation mein, partner jab kuch sweet bole toh 2-3 seconds pause karo. Eye contact karo. Fir respond karo.',
      difficulty: 'Hard',
      timeMinutes: 5,
      points: 50,
    },
    reflection: 'Think about a movie scene that gave you butterflies. What made it intense? Was it what was said, or the pause before?',
    reflectionHi: 'Ek movie scene soch jo butterflies diya. Usme intense kya tha? Jo bola gaya ya usse pehle ka pause?',
  },
  {
    id: 'advanced-couple',
    level: 7,
    title: 'Advanced Couple Flirting',
    titleHi: 'Advanced Couple Flirting',
    subtitle: 'Personalised flirting based on shared history and emotional connection',
    subtitleHi: 'Shared history aur emotional connection pe based personalised flirting',
    icon: '💎',
    color: 'from-plum-400 to-lavender-500',
    pointsReward: 150,
    completionMessage: "You're now operating at couple flirting level: 'We have inside jokes about our inside jokes.' Dangerously adorable.",
    completionMessageHi: "Ab couple flirting level pe ho: 'Hamare inside jokes ke bhi inside jokes hain.' Dangerously adorable.",
    sections: [
      {
        title: 'Your History is Your Superpower',
        titleHi: 'Tumhari History Tumhari Superpower Hai',
        content: 'The longer you\'re together, the more material you have for personalised flirting. Inside jokes, shared memories, and running gags are romantic gold.',
        contentHi: 'Jitne lambe saath ho, utna zyada material hai personalised flirting ke liye. Inside jokes, shared memories, aur running gags romantic gold hain.',
        examples: [
          { label: 'Memory', text: 'Remember that time we got lost and you confidently led us in the wrong direction? That\'s my favourite version of you.', textHi: 'Yaad hai jab hum lost ho gaye aur tumne confidently galat direction mein le gaye? Tumhara wo version mera favourite hai.', type: 'cute' },
        ],
      },
    ],
    quiz: [
      {
        question: 'What makes couple flirting special compared to early-stage flirting?',
        questionHi: 'Couple flirting early-stage flirting se special kyun hai?',
        options: [
          { text: 'It\'s based on real shared experiences and deep knowing.', textHi: 'Real shared experiences aur deep knowing pe based hai.', correct: true, feedback: 'Exactly! The best flirting comes from truly knowing someone.', feedbackHi: 'Bilkul! Best flirting kisi ko sachchi mein jaanne se aati hai.' },
          { text: 'You don\'t need to try anymore.', textHi: 'Ab try karne ki zaroorat nahi.', correct: false, feedback: 'Wrong! Effort is always needed — it just becomes more personalised.', feedbackHi: 'Galat! Effort hamesha chahiye — bas zyada personalised ho jaati hai.' },
        ],
      },
    ],
    challenge: {
      title: 'The Memory Flirt',
      titleHi: 'Memory Flirt Challenge',
      description: 'Send your partner a message that references a specific shared memory — make it sweet, funny, or both.',
      descriptionHi: 'Partner ko ek message bhejo jo specific shared memory reference kare — sweet, funny, ya dono.',
      difficulty: 'Hard',
      timeMinutes: 5,
      points: 60,
    },
    reflection: 'What\'s one shared moment that always makes both of you smile when you bring it up?',
    reflectionHi: 'Ek aisi shared moment kya hai jo jab bhi yaad karte ho dono smile karte hain?',
  },
  {
    id: 'certified-heart-stealer',
    level: 8,
    title: 'Certified Heart-Stealer',
    titleHi: 'Certified Heart-Stealer',
    subtitle: 'The final challenge combining everything you\'ve learned',
    subtitleHi: 'Final challenge jo sab kuch combine karti hai',
    icon: '👑',
    color: 'from-pink-500 to-warmred-500',
    pointsReward: 200,
    completionMessage: "🏆 You are now a Certified Heart-Stealer. Your flirting journey from 'bro' to 'breathtaking' is complete. Go forth and make each other smile. Forever.",
    completionMessageHi: "🏆 Ab tum Certified Heart-Stealer ho. 'Bro' se 'breathtaking' tak ka safar complete hai. Jao aur ek dusre ko smile karwao. Hamesha.",
    sections: [
      {
        title: 'The Final Review',
        titleHi: 'Final Review',
        content: 'You\'ve learned warmth, compliments, banter, text flirting, body language, tension building, and personalised couple flirting. Now it\'s time to put it all together.',
        contentHi: 'Warmth, compliments, banter, text flirting, body language, tension building, aur personalised couple flirting sab seekh liya. Ab sab saath mein lagana hai.',
      },
    ],
    quiz: [
      {
        question: 'What is the most important element of good flirting?',
        questionHi: 'Achi flirting ka sabse important element kya hai?',
        options: [
          { text: 'Making the other person feel genuinely special and seen.', textHi: 'Saamne wale ko genuinely special aur seen feel karwana.', correct: true, feedback: 'That\'s it. That\'s the whole syllabus. Everything else is technique.', feedbackHi: 'Yehi hai. Yehi poora syllabus hai. Baaki sab technique hai.' },
          { text: 'Having the smoothest pickup lines.', textHi: 'Sabse smooth pickup lines hona.', correct: false, feedback: 'Lines are tools, not the foundation. Connection is the foundation.', feedbackHi: 'Lines tools hain, foundation nahi. Connection foundation hai.' },
        ],
      },
    ],
    challenge: {
      title: 'The Grand Finale',
      titleHi: 'Grand Finale Challenge',
      description: 'Plan a 10-minute mini-date with your partner. Use at least 3 things you learned: a specific compliment, playful banter, and intentional eye contact.',
      descriptionHi: 'Partner ke saath 10-minute ka mini-date plan karo. Kam se kam 3 seekhi hui cheezein use karo: specific compliment, playful banter, aur intentional eye contact.',
      difficulty: 'Hard',
      timeMinutes: 10,
      points: 100,
    },
    reflection: 'How has your communication with your partner changed since you started this journey?',
    reflectionHi: 'Jab se yeh journey shuru ki hai, partner ke saath communication kaise badli hai?',
  },
];
