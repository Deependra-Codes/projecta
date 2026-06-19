export interface Phrase {
  id: string;
  text: string;
  textHi: string;
  category: string;
  tags: string[];
}

export const phraseCategories = [
  'Cute', 'Funny', 'Shy', 'Romantic', 'Confident', 'Slightly Bold',
  'Long-Distance', 'Morning', 'Night', 'Before a Date', 'After a Date',
  'Compliments', 'Banter', 'Voice Note Ideas', 'First-Time Flirting',
];

export const phrases: Phrase[] = [
  // Cute
  { id: 'c1', text: "I like how easy it is to smile around you.", textHi: "Tumhare aas paas smile karna kitna easy hai, yeh mujhe pasand hai.", category: 'Cute', tags: ['sweet', 'simple'] },
  { id: 'c2', text: "You're becoming my favourite notification.", textHi: "Tum meri favourite notification ban rahe ho.", category: 'Cute', tags: ['text', 'modern'] },
  { id: 'c3', text: "I saw something today that reminded me of you. Unfortunately, it was adorable.", textHi: "Aaj kuch dekha jo tumhari yaad dila gaya. Unfortunately, bahut adorable tha.", category: 'Cute', tags: ['sweet', 'playful'] },
  { id: 'c4', text: "You're the kind of person who makes ordinary moments feel special.", textHi: "Tum wo insaan ho jo ordinary moments ko special bana dete ho.", category: 'Cute', tags: ['deep', 'sweet'] },
  { id: 'c5', text: "My favourite part of the day is the part where I talk to you.", textHi: "Din ka mera favourite part wo hota hai jab tumse baat hoti hai.", category: 'Cute', tags: ['sweet', 'daily'] },
  { id: 'c6', text: "You make me want to be the kind of person who sends good morning texts.", textHi: "Tumhari wajah se main good morning texts bhejne wala insaan banna chahta hoon.", category: 'Cute', tags: ['sweet', 'morning'] },

  // Funny
  { id: 'f1', text: "I had a productive day until you appeared in my thoughts without an appointment.", textHi: "Productive din tha jab tak tum bina appointment ke mere thoughts mein aa gaye.", category: 'Funny', tags: ['witty', 'text'] },
  { id: 'f2', text: "You're distracting. I'm considering filing a formal complaint.", textHi: "Tum distracting ho. Main formal complaint file karne ki soch raha hoon.", category: 'Funny', tags: ['witty', 'bold'] },
  { id: 'f3', text: "Being this cute without a licence seems illegal.", textHi: "Bina licence ke itna cute hona illegal lagta hai.", category: 'Funny', tags: ['playful', 'compliment'] },
  { id: 'f4', text: "You're like Wi-Fi. I feel a connection.", textHi: "Tum Wi-Fi jaisi ho. Connection feel ho raha hai.", category: 'Funny', tags: ['cheesy', 'fun'] },
  { id: 'f5', text: "I'd offer you my jacket, but I like how you look when you're slightly cold and clingy.", textHi: "Jacket offer karta lekin tumhara slightly cold aur clingy wala look pasand hai.", category: 'Funny', tags: ['playful', 'teasing'] },
  { id: 'f6', text: "I wasn't planning on flirting today, but here you are looking like that.", textHi: "Aaj flirt karne ka plan nahi tha, lekin tum aise dikh rahe ho.", category: 'Funny', tags: ['spontaneous', 'bold'] },

  // Shy
  { id: 's1', text: "I'm not very good at saying this, but you looked really nice today.", textHi: "Main yeh kehne mein acha nahi hoon, lekin aaj bahut ache lag rahe the.", category: 'Shy', tags: ['honest', 'vulnerable'] },
  { id: 's2', text: "I was going to say something smooth, but then you smiled.", textHi: "Kuch smooth bolne wala tha, lekin fir tum muskuraye.", category: 'Shy', tags: ['sweet', 'nervous'] },
  { id: 's3', text: "I like talking to you more than I know how to admit normally.", textHi: "Tumse baat karna mujhe itna pasand hai jitna normally admit nahi kar pata.", category: 'Shy', tags: ['honest', 'deep'] },
  { id: 's4', text: "I get slightly nervous when you look at me like that, and I don't hate it.", textHi: "Jab aise dekhte ho toh thoda nervous hota hoon, aur mujhe bura nahi lagta.", category: 'Shy', tags: ['vulnerable', 'sweet'] },
  { id: 's5', text: "I probably think about you more than my message history would suggest.", textHi: "Shayad main tumhare baare mein utna sochta hoon jitna message history nahi dikhati.", category: 'Shy', tags: ['honest', 'text'] },

  // Romantic
  { id: 'r1', text: "You're still the person I want to tell everything to first.", textHi: "Tum ab bhi wo insaan ho jise main sab kuch pehle batana chahta hoon.", category: 'Romantic', tags: ['deep', 'couple'] },
  { id: 'r2', text: "Somehow, you're both my peace and my favourite problem.", textHi: "Pata nahi kaise, tum meri peace bhi ho aur meri favourite problem bhi.", category: 'Romantic', tags: ['deep', 'couple'] },
  { id: 'r3', text: "I know your annoying habits now, and unfortunately, I still like you.", textHi: "Tumhari annoying habits ab pata hain, aur unfortunately, abhi bhi pasand ho.", category: 'Romantic', tags: ['realistic', 'couple'] },
  { id: 'r4', text: "Every love song suddenly makes sense and it's your fault.", textHi: "Har love song suddenly samajh aa raha hai aur teri galti hai.", category: 'Romantic', tags: ['sweet', 'dramatic'] },
  { id: 'r5', text: "I didn't know I was looking for someone until you showed up.", textHi: "Pata nahi tha ki kisi ko dhundh raha tha jab tak tum nahi aaye.", category: 'Romantic', tags: ['deep', 'sincere'] },

  // Confident
  { id: 'co1', text: "I like the effect I have on your smile.", textHi: "Tumhari smile pe mera jo effect hai, wo mujhe pasand hai.", category: 'Confident', tags: ['bold', 'smooth'] },
  { id: 'co2', text: "You look good, and yes, I am staring respectfully.", textHi: "Ache lag rahe ho, aur haan, main respectfully ghoor raha hoon.", category: 'Confident', tags: ['bold', 'funny'] },
  { id: 'co3', text: "I was trying to play it cool, but you're making that unnecessarily difficult.", textHi: "Cool rehne ki koshish kar raha tha, lekin tum unnecessarily mushkil bana rahe ho.", category: 'Confident', tags: ['smooth', 'playful'] },
  { id: 'co4', text: "I don't chase, but for you, I'd consider a light jog.", textHi: "Main chase nahi karta, lekin tumhare liye halki si jogging consider karunga.", category: 'Confident', tags: ['funny', 'bold'] },
  { id: 'co5', text: "You should be careful. I'm starting to get genuinely attached.", textHi: "Sambhal ke. Main genuinely attached hona shuru ho raha hoon.", category: 'Confident', tags: ['honest', 'bold'] },

  // Slightly Bold
  { id: 'b1', text: "I can't decide if I want to hug you or just stare at you a little longer.", textHi: "Decide nahi ho raha ki tumhe hug karun ya thodi der aur dekhu.", category: 'Slightly Bold', tags: ['bold', 'sweet'] },
  { id: 'b2', text: "You're dangerously close to making me say something I can't take back.", textHi: "Tum dangerously close ho mujhse kuch aisa bulwane ke jo wapas nahi le sakta.", category: 'Slightly Bold', tags: ['tension', 'bold'] },
  { id: 'b3', text: "The way you looked at me today? Yeah, I'm still thinking about it.", textHi: "Aaj jis tarah dekha mujhe? Haan, abhi bhi soch raha hoon.", category: 'Slightly Bold', tags: ['bold', 'memory'] },

  // Long-Distance
  { id: 'ld1', text: "Distance means nothing when someone means everything.", textHi: "Distance kuch nahi jab koi sab kuch ho.", category: 'Long-Distance', tags: ['romantic', 'deep'] },
  { id: 'ld2', text: "I hate that you're not here, but I love that you're mine.", textHi: "Nafrat hai ki yahan nahi ho, lekin pyaar hai ki mere ho.", category: 'Long-Distance', tags: ['romantic', 'bittersweet'] },
  { id: 'ld3', text: "Send me a picture so I can show my pillow what it's competing with.", textHi: "Ek photo bhejo taaki apne pillow ko dikha sakun ki competition kya hai.", category: 'Long-Distance', tags: ['funny', 'cute'] },

  // Morning
  { id: 'm1', text: "Good morning! First thought: you. Second thought: coffee. You're winning.", textHi: "Good morning! Pehla thought: tum. Doosra: coffee. Tum jeet rahe ho.", category: 'Morning', tags: ['cute', 'daily'] },
  { id: 'm2', text: "Woke up and chose to be ridiculously attracted to you today. Again.", textHi: "Utha aur aaj phir se ridiculously attracted hone ka decision liya. Phir se.", category: 'Morning', tags: ['funny', 'bold'] },
  { id: 'm3', text: "Hope your day is as bright as the smile you give me.", textHi: "Umeed hai tumhara din utna bright ho jitni tum mujhe smile dete ho.", category: 'Morning', tags: ['sweet', 'romantic'] },

  // Night
  { id: 'n1', text: "Good night. Try not to miss me too dramatically.", textHi: "Good night. Zyada dramatically miss mat karna.", category: 'Night', tags: ['playful', 'confident'] },
  { id: 'n2', text: "Last person I'm thinking about tonight? You. First person tomorrow? Also you. You're monopolising my brain.", textHi: "Raat ko last thought? Tum. Kal subah pehla? Bhi tum. Mere brain pe monopoly hai tumhara.", category: 'Night', tags: ['cute', 'romantic'] },
  { id: 'n3', text: "Sweet dreams. I'll probably be in them anyway.", textHi: "Sweet dreams. Main waise bhi unmein hoon probably.", category: 'Night', tags: ['confident', 'playful'] },

  // Before a Date
  { id: 'bd1', text: "Getting ready and trying not to look like I'm trying too hard. (I am.)", textHi: "Ready ho raha hoon aur zyada try nahi kar raha aise dikhane ki koshish. (Kar raha hoon.)", category: 'Before a Date', tags: ['honest', 'funny'] },
  { id: 'bd2', text: "Fair warning: I plan to be very charming today.", textHi: "Warning: aaj bahut charming hone ka plan hai.", category: 'Before a Date', tags: ['confident', 'playful'] },

  // After a Date
  { id: 'ad1', text: "I had a great time today. My cheeks hurt from smiling. Sending you the bill.", textHi: "Aaj bahut acha time tha. Smile karte karte galon mein dard. Bill bhej raha hoon.", category: 'After a Date', tags: ['funny', 'sweet'] },
  { id: 'ad2', text: "Got home safe. Missing you already. This is getting embarrassing.", textHi: "Ghar safe pahunch gaya. Already miss kar raha hoon. Yeh embarrassing ho raha hai.", category: 'After a Date', tags: ['honest', 'cute'] },

  // Compliments
  { id: 'cm1', text: "Your laugh is genuinely one of the best sounds I've ever heard.", textHi: "Tumhari hansi sachchi mein sabse achi sounds mein se ek hai jo maine suni hai.", category: 'Compliments', tags: ['deep', 'specific'] },
  { id: 'cm2', text: "The way you care about people without making a big deal out of it is really attractive.", textHi: "Jis tarah tum logon ki care karte ho bina show kiye, wo really attractive hai.", category: 'Compliments', tags: ['personality', 'specific'] },

  // Banter
  { id: 'bn1', text: "Oh, you think you're funnier than me? That's adorable. Wrong, but adorable.", textHi: "Oh, tumhe lagta hai tum mujhse funny ho? Adorable hai. Galat hai, lekin adorable.", category: 'Banter', tags: ['teasing', 'playful'] },
  { id: 'bn2', text: "I'd let you win this argument, but watching you try so hard is too entertaining.", textHi: "Yeh argument jeetne deta lekin tumhara itna try karna bahut entertaining hai.", category: 'Banter', tags: ['teasing', 'affectionate'] },

  // Voice Note Ideas
  { id: 'vn1', text: "Record: 'Hey, I just wanted you to hear me say that I'm thinking about you right now.'", textHi: "Record karo: 'Hey, bas yeh sunana tha ki abhi tumhare baare mein soch raha hoon.'", category: 'Voice Note Ideas', tags: ['sweet', 'intimate'] },
  { id: 'vn2', text: "Record: 'I can't explain it over text. Just know that you made me smile today.'", textHi: "Record karo: 'Text pe explain nahi ho sakta. Bas jaano ki aaj tumne mujhe smile karwaya.'", category: 'Voice Note Ideas', tags: ['sweet', 'personal'] },

  // First-Time Flirting
  { id: 'ft1', text: "I'm not usually this forward, but you make it hard not to be.", textHi: "Main usually itna forward nahi hoon, lekin tumhari wajah se mushkil hai.", category: 'First-Time Flirting', tags: ['honest', 'brave'] },
  { id: 'ft2', text: "I've been trying to think of something smooth to say, but you keep making me forget.", textHi: "Kuch smooth sochne ki koshish kar raha tha, lekin tum bhulwa dete ho.", category: 'First-Time Flirting', tags: ['sweet', 'nervous'] },
];

export interface ReplyOption {
  partnerSaid: string;
  partnerSaidHi: string;
  responses: {
    tone: string;
    text: string;
    textHi: string;
  }[];
}

export const replyOptions: ReplyOption[] = [
  {
    partnerSaid: "You look cute.",
    partnerSaidHi: "Cute lag rahe ho.",
    responses: [
      { tone: 'Shy', text: "Thanks... you're not so bad yourself.", textHi: "Thanks... tum bhi bure nahi ho." },
      { tone: 'Funny', text: "I know. It's a full-time job.", textHi: "Pata hai. Full-time job hai." },
      { tone: 'Sweet', text: "Coming from you, that means a lot.", textHi: "Tumse sunke bahut acha laga." },
      { tone: 'Confident', text: "Thank you. I was hoping you'd notice.", textHi: "Thank you. Umeed thi notice karoge." },
      { tone: 'Dramatic', text: "Finally! The recognition ceremony has begun!", textHi: "Finally! Recognition ceremony shuru ho gayi!" },
      { tone: 'Bold', text: "Keep looking. It only gets better.", textHi: "Dekhte raho. Aur bhi better hota jaata hai." },
    ],
  },
  {
    partnerSaid: "I miss you.",
    partnerSaidHi: "Tumhe miss kar raha/rahi hoon.",
    responses: [
      { tone: 'Shy', text: "I miss you too... more than I'd admit out loud.", textHi: "Main bhi... bol ke admit karne se zyada." },
      { tone: 'Funny', text: "Understandable. I am a premium experience.", textHi: "Samajh aa sakta hai. Main premium experience hoon." },
      { tone: 'Sweet', text: "I miss you too. Things feel slightly less interesting without you.", textHi: "Main bhi miss kar raha hoon. Tumhare bina sab thoda kam interesting hai." },
      { tone: 'Confident', text: "Good. I was hoping I wasn't the only one.", textHi: "Acha. Umeed thi akela nahi hoon." },
      { tone: 'Dramatic', text: "At last! The official confession has arrived!", textHi: "Chalo! Official confession aa gayi!" },
      { tone: 'Bold', text: "Then come see me. I dare you.", textHi: "Toh aa jao milne. Dare hai." },
    ],
  },
  {
    partnerSaid: "What are you doing?",
    partnerSaidHi: "Kya kar rahe ho?",
    responses: [
      { tone: 'Shy', text: "Nothing much... was actually just thinking about you.", textHi: "Kuch khaas nahi... actually tumhare baare mein soch raha tha." },
      { tone: 'Funny', text: "Waiting for you to text me. Oh wait, you did.", textHi: "Tumhara text wait kar raha tha. Oh wait, aa gaya." },
      { tone: 'Sweet', text: "Smiling because you texted.", textHi: "Smile kar raha hoon kyunki tumne text kiya." },
      { tone: 'Confident', text: "Getting better-looking by the minute. You?", textHi: "Har minute zyada handsome ho raha hoon. Tum?" },
      { tone: 'Dramatic', text: "Writing my autobiography. Chapter 7: The Person Who Keeps Distracting Me.", textHi: "Autobiography likh raha hoon. Chapter 7: Wo Insaan Jo Distract Karta Rehta Hai." },
      { tone: 'Bold', text: "Wishing you were here. That's about it.", textHi: "Wish kar raha hoon tum yahan hoti. Bas itna." },
    ],
  },
  {
    partnerSaid: "Good night.",
    partnerSaidHi: "Good night.",
    responses: [
      { tone: 'Shy', text: "Good night. I hope I'm in your dreams. If not, I'll try harder.", textHi: "Good night. Umeed hai sapne mein aaun. Nahi aaya toh zyada try karunga." },
      { tone: 'Funny', text: "Good night. Try not to miss me too dramatically.", textHi: "Good night. Zyada dramatically miss mat karna." },
      { tone: 'Sweet', text: "Good night. You're the best thing that happened today.", textHi: "Good night. Tum aaj ki sabse achi cheez the." },
      { tone: 'Confident', text: "Good night. I'll be your first thought tomorrow.", textHi: "Good night. Kal subah pehla thought main rahunga." },
      { tone: 'Dramatic', text: "Parting is such sweet sorrow! Until tomorrow, my love!", textHi: "Judai kitni meethi hai! Kal tak, mere pyaar!" },
      { tone: 'Bold', text: "Not yet. Five more minutes of you.", textHi: "Abhi nahi. Paanch minute aur tumhare." },
    ],
  },
  {
    partnerSaid: "I had a bad day.",
    partnerSaidHi: "Aaj ka din bura tha.",
    responses: [
      { tone: 'Shy', text: "I'm sorry. If it helps, I'm here and I care.", textHi: "Sorry yaar. Agar help kare toh main hoon aur care karta hoon." },
      { tone: 'Funny', text: "Bad day? I'm prescribing 10 minutes of talking to me. Doctor's orders.", textHi: "Bura din? 10 minute mujhse baat karo. Doctor's orders." },
      { tone: 'Sweet', text: "Tell me everything. I'm not going anywhere.", textHi: "Sab batao. Main kahin nahi ja raha." },
      { tone: 'Confident', text: "Let me fix that. Starting now.", textHi: "Main theek karta hoon. Abhi se shuru." },
      { tone: 'Dramatic', text: "Who do I need to fight? Give me names.", textHi: "Kisse ladna hai? Naam do." },
      { tone: 'Bold', text: "Come here. Some things are better fixed in person.", textHi: "Idhar aao. Kuch cheezein in person better fix hoti hain." },
    ],
  },
  {
    partnerSaid: "Send me a picture.",
    partnerSaidHi: "Ek photo bhejo.",
    responses: [
      { tone: 'Shy', text: "Only if you promise not to judge my current state.", textHi: "Sirf agar promise karo meri current haalat judge nahi karoge." },
      { tone: 'Funny', text: "I need visual confirmation that you're still as cute as I remember. Your turn first.", textHi: "Mujhe visual confirmation chahiye tum abhi bhi utne cute ho. Pehle tum." },
      { tone: 'Sweet', text: "For you? Always.", textHi: "Tumhare liye? Hamesha." },
      { tone: 'Confident', text: "Are you prepared for this level of attractiveness?", textHi: "Itni attractiveness ke liye tayyar ho?" },
      { tone: 'Dramatic', text: "You want a picture? In THIS lighting? You deserve gallery-quality.", textHi: "Photo chahiye? IS lighting mein? Tum gallery-quality deserve karte ho." },
      { tone: 'Bold', text: "Why look at a picture when you could come see the real thing?", textHi: "Photo kyun dekho jab asli cheez dekh sakte ho?" },
    ],
  },
  {
    partnerSaid: "I was thinking about you.",
    partnerSaidHi: "Tumhare baare mein soch raha/rahi tha.",
    responses: [
      { tone: 'Shy', text: "Really? That... actually makes me really happy.", textHi: "Sach mein? Wo... actually bahut khush kar diya." },
      { tone: 'Funny', text: "As you should. I'm very thinkable.", textHi: "Jaisa ki tumhe karna chahiye. Main bahut thinkable hoon." },
      { tone: 'Sweet', text: "That's funny, because you've been on my mind all day too.", textHi: "Funny hai, kyunki tum bhi poora din mere dimaag mein the." },
      { tone: 'Confident', text: "I know. I could feel it.", textHi: "Pata hai. Feel ho raha tha." },
      { tone: 'Dramatic', text: "The universe keeps bringing our thoughts together!", textHi: "Universe hamare thoughts ko saath la raha hai!" },
      { tone: 'Bold', text: "Good thoughts, I hope. The kind you can't say out loud.", textHi: "Ache thoughts honge. Wo wale jo bol nahi sakte." },
    ],
  },
  {
    partnerSaid: "You're annoying.",
    partnerSaidHi: "Tum annoying ho.",
    responses: [
      { tone: 'Shy', text: "I know... but you still like me, right?", textHi: "Pata hai... lekin phir bhi pasand ho na main?" },
      { tone: 'Funny', text: "Annoying is my love language. You're welcome.", textHi: "Annoying meri love language hai. Welcome." },
      { tone: 'Sweet', text: "But I'm YOUR annoying person. That counts for something.", textHi: "Lekin main TUMHARA annoying person hoon. Wo kuch toh count karta hai." },
      { tone: 'Confident', text: "And yet, here you are, still texting me.", textHi: "Aur phir bhi, yahan ho, mujhe text kar rahe ho." },
      { tone: 'Dramatic', text: "I prefer 'entertainingly persistent.'", textHi: "Main 'entertainingly persistent' prefer karta hoon." },
      { tone: 'Bold', text: "You love it. Don't lie.", textHi: "Tumhe pasand hai. Jhooth mat bolo." },
    ],
  },
  {
    partnerSaid: "Stop flirting.",
    partnerSaidHi: "Flirt karna band karo.",
    responses: [
      { tone: 'Shy', text: "Was I? I didn't even realise... okay maybe a little.", textHi: "Kar raha tha? Pata bhi nahi chala... okay thoda kar raha tha." },
      { tone: 'Funny', text: "I would, but you keep making it impossible.", textHi: "Karta, lekin tum impossible bana rahe ho." },
      { tone: 'Sweet', text: "I can't help it. You make it too easy.", textHi: "Kya karun. Tum bahut easy bana dete ho." },
      { tone: 'Confident', text: "Make me.", textHi: "Karwa ke dikhao." },
      { tone: 'Dramatic', text: "You want me to stop being charming? That's like asking the sun to stop shining!", textHi: "Charming hona band karun? Yeh suraj se roshni band karne jaisa hai!" },
      { tone: 'Bold', text: "I'll stop when you stop being this attractive.", textHi: "Jab tum itne attractive hona band karo, tab band karunga." },
    ],
  },
  {
    partnerSaid: "Come meet me.",
    partnerSaidHi: "Aao milne.",
    responses: [
      { tone: 'Shy', text: "Really? You want to see me? I'm already getting ready.", textHi: "Sach mein? Mujhse milna hai? Main already ready ho raha hoon." },
      { tone: 'Funny', text: "On my way. Please prepare yourself mentally and emotionally.", textHi: "Aa raha hoon. Mentally aur emotionally tayyar raho." },
      { tone: 'Sweet', text: "You don't have to ask twice.", textHi: "Do baar nahi bolna padta." },
      { tone: 'Confident', text: "I was already thinking about it. Great minds.", textHi: "Pehle se soch raha tha. Great minds." },
      { tone: 'Dramatic', text: "I shall cross mountains and traffic to reach you!", textHi: "Pahadon aur traffic ko paar karke aaunga!" },
      { tone: 'Bold', text: "Name the time and place. I'm there.", textHi: "Time aur jagah bolo. Main wahan hoon." },
    ],
  },
  {
    partnerSaid: "Why are you staring?",
    partnerSaidHi: "Kyun ghoor rahe ho?",
    responses: [
      { tone: 'Shy', text: "I wasn't staring... I was just... admiring. Quietly.", textHi: "Ghoor nahi raha tha... bas... quietly admire kar raha tha." },
      { tone: 'Funny', text: "Sorry, I thought you were a work of art and I was at a museum.", textHi: "Sorry, laga tum art ho aur main museum mein hoon." },
      { tone: 'Sweet', text: "Because sometimes I can't believe you're real.", textHi: "Kyunki kabhi kabhi yakeen nahi hota tum real ho." },
      { tone: 'Confident', text: "Because you look worth staring at. Respectfully.", textHi: "Kyunki tum dekhne layak lag rahe ho. Respectfully." },
      { tone: 'Dramatic', text: "I was composing poetry in my head. You interrupted my masterpiece!", textHi: "Dimaag mein poetry compose kar raha tha. Masterpiece interrupt kar di!" },
      { tone: 'Bold', text: "Because looking away seems like a waste.", textHi: "Kyunki nazar hatana time ki barbaadi lagti hai." },
    ],
  },
  {
    partnerSaid: "You never compliment me.",
    partnerSaidHi: "Tum kabhi compliment nahi karte.",
    responses: [
      { tone: 'Shy', text: "I think them all the time... I'm just not great at saying them out loud.", textHi: "Sochta hamesha hoon... bolne mein itna acha nahi hoon." },
      { tone: 'Funny', text: "I was saving them all up for one dramatic moment. Here: you're incredible.", textHi: "Sab ek dramatic moment ke liye save kar raha tha. Yeh lo: tum incredible ho." },
      { tone: 'Sweet', text: "You're right. I'll fix that. Starting now: you're beautiful inside and out.", textHi: "Sahi keh rahe ho. Abhi theek karta hoon: tum andar se aur bahar se sundar ho." },
      { tone: 'Confident', text: "Fair point. Let me list everything I've been thinking but not saying.", textHi: "Fair point. Jo soch raha tha lekin bola nahi, wo list karta hoon." },
      { tone: 'Dramatic', text: "How dare you say that! You are the moon! The stars! The... okay I see your point.", textHi: "Yeh kaise keh sakte ho! Tum chaand ho! Taare ho! Wo... okay point samjha." },
      { tone: 'Bold', text: "I don't compliment you because you'd be too powerful. But here goes...", textHi: "Isliye nahi karta kyunki bahut powerful ho jaoge. Lekin chalo..." },
    ],
  },
];

export const datePrompts = [
  { category: 'Funny', text: "Describe your partner using three food items.", textHi: "Partner ko teen food items se describe karo." },
  { category: 'Funny', text: "Create a ridiculous couple nickname and defend it like it's brilliant.", textHi: "Ek ridiculous couple nickname banao aur aise defend karo jaise brilliant hai." },
  { category: 'Funny', text: "Describe your partner using only three movie titles.", textHi: "Partner ko sirf teen movie titles se describe karo." },
  { category: 'Romantic', text: "What was the first moment you thought, 'Okay, I like this person'?", textHi: "Pehla moment kaunsa tha jab socha, 'Okay, mujhe yeh insaan pasand hai'?" },
  { category: 'Romantic', text: "What compliment from your partner would affect you the most?", textHi: "Partner ka kaunsa compliment tumhe sabse zyada affect karega?" },
  { category: 'Romantic', text: "What kind of flirting would you like more often?", textHi: "Kaisi flirting zyada chahte ho?" },
  { category: 'Memories', text: "What's your favourite memory of the two of you together?", textHi: "Dono ki saath ki favourite memory kya hai?" },
  { category: 'Memories', text: "Recreate your first conversation, but make both characters overly confident.", textHi: "Pehli conversation recreate karo, lekin dono characters overly confident banao." },
  { category: 'Compliments', text: "What small thing does your partner do that you secretly find attractive?", textHi: "Partner ki kaun si choti cheez secretly attractive lagti hai?" },
  { category: 'Compliments', text: "What is your partner's most dangerously cute habit?", textHi: "Partner ki sabse dangerously cute habit kya hai?" },
  { category: 'Attraction', text: "What physical feature of your partner do you notice most?", textHi: "Partner ka kaunsa physical feature sabse zyada notice karte ho?" },
  { category: 'Attraction', text: "When did your partner last make your heart beat faster?", textHi: "Last kab partner ne dil ki dhadkan tez ki?" },
  { category: 'Future', text: "What's one thing you want to do together that you haven't done yet?", textHi: "Ek cheez jo saath karna chahte ho lekin abhi tak nahi ki?" },
  { category: 'Future', text: "Where do you see us in five years? (Be specific and adorable.)", textHi: "Paanch saal mein hum kahan honge? (Specific aur adorable bolo.)" },
  { category: 'Deep Connection', text: "What's something you've never told your partner but always wanted to?", textHi: "Kya cheez hai jo partner ko kabhi nahi boli lekin hamesha bolna chaha?" },
  { category: 'Deep Connection', text: "What makes you feel most loved by your partner?", textHi: "Partner se sabse zyada loved kab feel hota hai?" },
  { category: 'Slightly Bold', text: "What's the most attractive thing your partner does without realising?", textHi: "Partner ki sabse attractive cheez kya hai jo bina realise kiye karte hain?" },
  { category: 'Slightly Bold', text: "If you had to write a pickup line that only works on your partner, what would it be?", textHi: "Agar ek aisi pickup line likhni ho jo sirf partner pe kaam kare, kya hogi?" },
];
