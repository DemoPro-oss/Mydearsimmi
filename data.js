// ============================================================
// CUSTOMIZE YOUR GIFT HERE — Easy Config for Simmi's Birthday
// ============================================================

const GIFT_CONFIG = {
  // Intro & Personal Info
  introTagline: "A Little Musical Surprise",
  introHeading: "Happy Birthday My dear Madam Jiiii",
  introSubtext: "Every song, memory, and word inside is wrapped with love—just for you.",
  enterButtonText: "🎁 Enter in your present ✨",
  signOff: "— Always Yours, Mr. Buddhu ♥",

  // Voice Note (plays right when she clicks "Enter in your present")
  // Drop your recording into the audio/ folder as birthday-voice.mp3 (or .m4a / .wav)
  voiceNoteFiles: [
    "audio/birthday-voice.mp3",
    "audio/birthday-voice.m4a",
    "audio/birthday-voice.wav",
    "audio/birthday-voice.ogg"
  ],

  // Passcode for "Open When..." Envelopes (e.g. her birthday DDMM like "2012")
  secretPasscode: "2012",
  passcodeHint: "Mera sabse favourite date aur month (DDMM)",

  // Intro Background Layout
  introTopMedia: [
    "photos/08_ethnic_gajra_moment.gif",
    "photos/07_cute_smile_glasses.jpg"
  ],
  introBottomPhotos: [
    "photos/01_cute_pink_hearts.jpg",
    "photos/02_maggi_video_call.jpg",
    "photos/03_pen_mustache_call.jpg",
    "photos/04_mr_budhu_card.jpg",
    "photos/05_red_sweater_tilt.jpg",
    "photos/06_red_sweater_mirror.jpg"
  ],

  // Side A (Our Memories) & Side B (Songs That Are So You)
  tracks: {
    A: [
      {
        id: "a1",
        title: "Kho Gaye Hum Kahan",
        artist: "Jasleen Royal & Prateek Kuhad",
        milestone: "Maggi Date on Call",
        date: "Side A • Track 01",
        timestamp: '0:46 — "Kahan ho tum chale aao..."',
        note: "Waise toh hum iske alawa kisi aur date pe gaye nahi hain, par jab yeh date hi hua karti thi, kam se kam hum khush the — matlab kuch nahi tha bas tu, main aur yeh VC hi the, aur hum enjoy karte the isme bhi. Yeh sab moments phir se jee payein, iske liye apna best dunga ab.",
        lyrics: [
          { time: 0, text: "Kho gaye hum kahan" },
          { time: 4, text: "Rangon sa yeh jahan" },
          { time: 9, text: "Kho gaye hum kahan" },
          { time: 12, text: "Rangon sa yeh jahan" },
          { time: 17, text: "Tedhe medhe raaste hain, jaadui imaaratein hain" },
          { time: 21, text: "Main bhi hoon, tu bhi hai yahan" },
          { time: 25, text: "Khoyi soyi sadkon pe, sitaaron ke kandhon pe hum" },
          { time: 29, text: "Naachte udte hain yahan" }
        ],
        photo: "photos/02_maggi_video_call.jpg",
        audioSrc: "audio/clips/a1.mp3",
        startTime: 22,
        endTime: 56,
        spotifyUrl: "https://open.spotify.com/search/Kho%20Gaye%20Hum%20Kahan",
        tilt: "polaroid-tilt-left",
        notes: [261.63, 329.63, 392.0, 523.25]
      },
      {
        id: "a2",
        title: "Kaise Hua",
        artist: "Vishal Mishra",
        milestone: "Silly Video Calls",
        date: "Side A • Track 02",
        timestamp: '1:05 — "Kaise hua, tu itna zaroori..."',
        note: "Yeh idea kis cartoon ka tha yaad ho agar, badhiya tha matlab 😂😂 Ek baar upar shift hou, table aaye, koshish karunga yeh saare moments ab dubara create karein aur agle bday pe naye moments ki photos laga pau — isme toh bachche lag rahe 😂😂",
        lyrics: [
          { time: 0, text: "Aankhein meri har jagah" },
          { time: 4, text: "Dhundhe tujhe bewajah" },
          { time: 9, text: "Yeh main hoon ya koi aur hai meri tarah" },
          { time: 21, text: "Kaise hua, kaise hua" },
          { time: 26, text: "Tu itna zaroori kaise hua" },
          { time: 32, text: "Kaise hua, kaise hua" },
          { time: 37, text: "Tu itna zaroori kaise hua" }
        ],
        photo: "photos/03_pen_mustache_call.jpg",
        audioSrc: "audio/clips/a2.mp3",
        startTime: 41,
        endTime: 84,
        spotifyUrl: "https://open.spotify.com/search/Kaise%20Hua%20Vishal%20Mishra",
        tilt: "polaroid-tilt-right",
        notes: [293.66, 349.23, 440.0, 523.25]
      },
      {
        id: "a3",
        title: "Tera Ban Jaunga",
        artist: "Akhil Sachdeva & Tulsi Kumar",
        milestone: 'Your "Mr. Budhu" Card',
        date: "Side A • Track 03",
        timestamp: '1:02 — "Meri raahein tere tak hain..."',
        note: "Maybe my best bday gift ever I got — uske baad se bday ka naash hi hua hai, par iske alawa mujhe koi bday gift nahi pasand na yaad kyunki woh kabhi bhi itna special nahi feel karwa paate mujhe jitna iss card ne karwaya tha, jisme sirf pure emotions the bas. So thank you for that gift Simmi, I love you that much now as I loved you before everything started crumbling — bas haste raho, khush raho.",
        lyrics: [
          { time: 0, text: "Meri raahein tere tak hain" },
          { time: 4, text: "Tujhpe hi toh mera haq hai" },
          { time: 9, text: "Ishq mera tu beshak hai" },
          { time: 14, text: "Tujhpe hi toh mera haq hai" }
        ],
        photo: "photos/04_mr_budhu_card.jpg",
        audioSrc: "audio/clips/a3.mp3",
        startTime: 11,
        endTime: 31,
        spotifyUrl: "https://open.spotify.com/search/Tera%20Ban%20Jaunga",
        tilt: "polaroid-tilt-left",
        notes: [261.63, 329.63, 440.0, 523.25]
      },
      {
        id: "a4",
        title: "Zaroor",
        artist: "Aparshakti Khurana & Savi Kahlon",
        milestone: "That Ethnic Evening",
        date: "Side A • Track 04 (GIF)",
        timestamp: '0:52 — Soft acoustic chorus',
        note: "Ispe toh main kya kahu — tareef karna main khatam kar chuka tha, par main bas jhalak bhi dekhta tha toh mujhe yehi tha ki yeh hamesha sirf pyari hi lagti hai. Par wahi pressure jiski need nahi thi usne words limit kar diye, jis wajah se express nahi kar paya feelings ko main. Main bachche sirf sorry hi keh sakta hu jab jab hurt kara tujhe uske liye, aur kuch nahi.",
        lyrics: [
          { time: 0, text: "Baithi kithe badlaan to door honi ae" },
          { time: 3, text: "Mere wango oh vi majboor honi ae" },
          { time: 6, text: "Sun di taan gall vi zaroor honi ae" },
          { time: 10, text: "Sun di taan gall vi zaroor honi ae" }
        ],
        photo: "photos/08_ethnic_gajra_moment.gif",
        audioSrc: "audio/clips/a4.mp3",
        startTime: 14,
        endTime: 28,
        spotifyUrl: "https://open.spotify.com/search/Zaroor%20Aparshakti%20Khurana",
        tilt: "polaroid-tilt-right",
        notes: [293.66, 392.0, 440.0, 587.33]
      }
    ],
    B: [
      {
        id: "b1",
        title: "Tum Se Hi",
        artist: "Mohit Chauhan",
        milestone: "Your Cutest Smile",
        date: "Side B • Track 01",
        timestamp: '0:42 — "Na hai yeh paana..."',
        note: "Yeh bas fix hai lagani — matlab bahut purani hai yeh toh, around 10th ki, par cute itni hai mujhe maze aate hain. Main hamesha jab bhi images uthata start se uthata toh mujhe yeh image khud kehti ki mujhe choose karo, main cute hu sabse 😂😂",
        lyrics: [
          { time: 0, text: "Tum se hi din hota hai" },
          { time: 4, text: "Surmayi shaam aati hai" },
          { time: 7, text: "Tum se hi, tum se hi" },
          { time: 11, text: "Har ghadi saans aati hai" },
          { time: 15, text: "Zindagi kehlati hai" },
          { time: 18, text: "Tum se hi, tum se hi" }
        ],
        photo: "photos/01_cute_pink_hearts.jpg",
        audioSrc: "audio/clips/b1.mp3",
        startTime: 59,
        endTime: 82,
        spotifyUrl: "https://open.spotify.com/search/Tum%20Se%20Hi%20Mohit%20Chauhan",
        tilt: "polaroid-tilt-left",
        notes: [246.94, 329.63, 392.0, 493.88]
      },
      {
        id: "b2",
        title: "Kasoor",
        artist: "Prateek Kuhad",
        milestone: "Red Sweater Vibes",
        date: "Side B • Track 02",
        timestamp: "1:04 — Guitar riff",
        note: "Yeh toh trip ki hai, matlab isse agli wali bhi — toh isme toh wahi hai, tu trip pe thi, tu expect kar rahi thi main propose karunga, main mood ki maa behen karne mein expert maine prank ka socha 😂 Par uske baad hi mujhe teri feelings confirm hui thi, toh mera manna hai jo hota hai achhe ke liye hota hai — toh mujhe maaf kar sakte ho? 🙇‍♂️🙇‍♂️",
        lyrics: [
          { time: 0, text: "Tere zulfon ki ye nami" },
          { time: 4, text: "Teri aankhon ka ye nasha" },
          { time: 8, text: "Yahan kho bhi jaaun toh main" },
          { time: 12, text: "Kya kasoor hai mera" }
        ],
        photo: "photos/05_red_sweater_tilt.jpg",
        audioSrc: "audio/clips/b2.mp3",
        startTime: 64,
        endTime: 81,
        spotifyUrl: "https://open.spotify.com/search/Kasoor%20Prateek%20Kuhad",
        tilt: "polaroid-tilt-right",
        notes: [261.63, 349.23, 440.0, 587.33]
      },
      {
        id: "b3",
        title: "Until I Found You",
        artist: "Stephen Sanchez",
        milestone: "Mirror Moments",
        date: "Side B • Track 03",
        timestamp: "0:55 — Chorus drop",
        note: "Isme tu gaana gaa rahi thi aur pyari toh lag hi rahi thi — thodi jealousy bhi thi, woh jo bhi accountant ka ladka Yogi Adityanath whatever it is, uske naam se chida rahi thi 😂 Par dekh at the end main hi pasand aaya tujhko! Bhale cheezein tough thi aur aage bhi ho sakti hain, par main apna best dunga ki jo smile ab tere chehre pe nahi hai woh main wapis lekar aaunga guarantee ke saath. Bas Simmi agar lage na main wapis kho raha hu shayad se, toh bas ek baar koshish karna ki main wapis track se na hilu, jaise tu hamesha karti hai.",
        lyrics: [
          { time: 0, text: "I would never fall in love again until I found her" },
          { time: 7, text: "I said I would never fall unless it's you I fall into" },
          { time: 14, text: "I was lost within the darkness, but then I found her" },
          { time: 20, text: "I found you" }
        ],
        photo: "photos/06_red_sweater_mirror.jpg",
        audioSrc: "audio/clips/b3.mp3",
        startTime: 37,
        endTime: 62,
        spotifyUrl: "https://open.spotify.com/search/Until%20I%20Found%20You%20Stephen%20Sanchez",
        tilt: "polaroid-tilt-left",
        notes: [261.63, 329.63, 392.0, 493.88]
      },
      {
        id: "b4",
        title: "Yellow",
        artist: "Coldplay",
        milestone: "Just You Being You",
        date: "Side B • Track 04",
        timestamp: '0:48 — "Look at the stars..."',
        note: "Yeh latest wali thi photo, and sach batau yeh snap se capture ki hai — cute si smile bhi aayi thi, par wahi tha usme daant zyada dikh rahe the, dubara leni padi! Bday wale din gaali khata achha thodi lagta main 😅😅 isliye bas thodi yeh wali li. And Simmi, aise jaise agar message padh kar hass rahi ho, likh kar deta hu aage bhi hassaunga.",
        lyrics: [
          { time: 0, text: "Look at the stars" },
          { time: 3, text: "Look how they shine for you" },
          { time: 8, text: "And everything you do" },
          { time: 14, text: "Yeah, they were all yellow" }
        ],
        photo: "photos/07_cute_smile_glasses.jpg",
        audioSrc: "audio/clips/b4.mp3",
        startTime: 35,
        endTime: 52,
        spotifyUrl: "https://open.spotify.com/search/Yellow%20Coldplay",
        tilt: "polaroid-tilt-right",
        notes: [293.66, 369.99, 440.0, 587.33]
      }
    ]
  },

  // "Open When..." Envelopes
  envelopes: [
    {
      title: "Open on Your Birthday 🎂",
      subtitle: "Read this first today",
      body: "Happy Birthday Simmi my dear. Bahut tough din dikhaye na tujhko? As a present bas yeh site nahi hai — as a present main try karunga wapis normal ho pau, apna best du ki tere liye best ban saku. Main apne aap ko improve karne ki jagah khota gaya bas dheere dheere, par as your bday gift try karunga ki main normal ho pau and best ho pau tere liye. Asking for another chance keh sakte, yeh bhi nahi keh sakta waisa dubara nahi hounga ab, par main apna best dunga 🫡"
    },
    {
      title: "Open When You Miss Me 💌",
      subtitle: "For quiet evenings",
      body: "I know main tere tough time mein tere saath nahi tha, main tere saath tab bhi nahi tha jab tu pain mein thi, main tere saath tab bhi nahi tha jab tujhe meri zarurat thi. It's like main kho sa gaya hu Simmi — bas apne aap ko upar uthane ke chakkar mein jo shayad sabko saath lekar chalna chahta tha woh akele bhagne laga, isliye sab chhutte chale gaye. Lekin main ab bilkul apne aap ko badalne ka try karunga ki tujhko apne saath lekar chal saku, jo ek partner karta hai apne partner ke liye. Bas Simmi ek baar bata dena ki takleef kya hai, main puri koshish karunga ki main tere liye present rahu 🫡"
    },
    {
      title: "Open When You Need a Smile 😊",
      subtitle: "Bad day emergency",
      body: "Main apna jo part tha woh puri tarah se fail kara hu and I don't like failures. Main tera ek matra dost tha jiske saath tu hasti thi, khelti thi, par main apne aap ko darkness mein phek chuka tha yeh maan kar ki shayad woh betterment ke liye hai, par cheezein deteriorate hoti rahi — English dekh, sudhar rahi hai meri 😂😂 itna bhari shabd bol diya! Main Simmi pura try karunga ki tere chehre pe phir se smile laa pau, and main bata du yeh surprise tha ki tujhe lage main shayad tera bday bhul gaya, par nahi, yeh nahi hone dunga main bilkul bhi. You are that much important to me ki bhale main darkness mein rehne lagu, main phir bhi tere liye sochta hi hu because you are the only one jo kisi matlab ke liye nahi saath thi kabhi bhi. So Thank you for everything 💕💕"
    },
    {
      title: "Open Late At Night 🌙",
      subtitle: "When you can’t sleep",
      body: "Gandi gandi baatein toh nahi karunga ab 😂😂 Yeh 'Open at Late Night' shady lag sakta hai ki jaise isme main gandi gandi cheezein daalunga, par iska matlab wahi hai — tu bahut nights aansuon ke saath soyi hai, par main try karunga teri har night cheerful ho and happy from now onwards, Simmi. Cheezein gradually nahi badlengi, par main try karunga changes aaye apne andar jo laa sakunga."
    }
  ],

  // Premium Membership in My Heart
  membership: {
    title: "Premium Membership in My Heart",
    description:
      "Your Premium Membership in My Heart (which you already own) has been officially renewed for another year & forever!",
    perks: [
      "Every time you need me, just let me know — I will always be there for you.",
      "You’ll always be my #1 priority, no matter how busy things get.",
      "Unlimited late-night talks, tightest hugs & someone who will always listen."
    ],
    feeText: "Fee: 0 (Because you are the only good thing I have)"
  },

  // Note of Sorry (Your exact Hinglish words)
  sorryNote: {
    tag: "♥ Note of Sorry • From My Heart",
    title: "I’m Sorry, Simmi",
    paragraphs: [
      "Simmi,",
      "Main bas yeh kehna chahta hu ki jo bhi cheezein kharab hui hain unki wajah bas yehi hai ki main apne aap ko kaam mein bahut hi zyada jhok chuka tha, ki mentally main yeh priority wagera kuch manage nahi kar paa raha hu. Na hi main apne sharir pe dhyan de paa raha, na family pe, na tujhpe. Main jaise hi balance karne ki cheezein sochta hu, cheezein wapis se ghum kar wahi aa jaati hain. Main kitna bhi try kar lu, main nahi jaan paa raha main kya karu kya nahi. Main uss line ko draw nahi kar paa raha, main priority nahi set kar paa raha, main family ko time nahi de paa raha, main sharir ko time nahi de paa raha.",
      "Main kabhi bhi kharab nahi karna chahta tha, na aisa tha ki bas intezar mein hu ki tu keh de sab khatam kar rahe aur hum khatam kar dein. It’s more like main tujhe hurt karta karta thak gaya tha. Main chahta tha tu hurt na ho mere behaviour ki wajah se, isliye chahta tha tu door ho jaye — main nahi chahta ki tu meri wajah se suffer kare. Main sab akele handle karne laga tha, par main nahi jaanta ki aisa kyu ho raha hai. Main bas naye year se try karunga ki sab sahi karne ka try karu, main samjhu ki haan sab cheezein zaroori hoti hain, bas kaam hi zaroori nahi hota. Main tujhse puch kar karu, inform kar ke karu, sab tujhe pata ho mere jeevan mein kya chal raha hai.",
      "Simmi, aisa kabhi bhi nahi tha ki jaise ab tere good morning, good night ke message band ho gaye toh mujhe usse farq nahi padta tha — bas maine point out karna khatam kar diya tha because wahi hai, main haq kho chuka hu. Kis muh se kahunga? Tujhpe dand thodi hai ki tu akeli dhoye iss sabko. Jab main emotionally unavailable hu toh tu kyu karegi? But iska yeh matlab nahi ki mujhko farq nahi padta. Main bas kaam mein itna zyada chala gaya ki sochne lagta hu, phir kaam aage aa jata hai toh usme chala jata hu, jis wajah se kya hota hai ki main jab react karu tab tak bahut der ho chuki hoti hai.",
      "Ghar mein bhi alag dikkatein hain — wahi zameen wagera bachi nahi kuch, toh main kis base pe aa jau agar acchi job nahi hai toh tere ghar? Future ka sochna main reason hai kharab hone ka, kyunki main kabhi bhi usme nahi tha ki timepass — agar main hu saath toh mujhe end tak ka hi chahiye. Aur yeh kabhi bhi nahi tha ki tu chali jaati toh sab sahi hota, kabhi nahi hota. Main bas aur deep chala gaya ki mujhe affect padna band ho jata. Maa-baap lad rahe hain, mera matlab nahi, kaam kar raha hu; papa daant rahe hain, who cares; mummy bol rahi hain, thodi der bolengi phir apne aap ruk jayengi — mera aisa haal ho gaya hai. Aise kaam ka bhi koi matlab nahi, par mujhe lagta hai jaise dimag reality se escape karne ke liye kaam dhundta hai. Ab kaam bahana hai ki harsh reality jo mentally shayad harm kare mujhe, woh na ho. And main isme nahi rehna chahta, par bahar bhi nahi nikal paa raha.",
      "Main bas next year phir try karunga ki shayad next year se yeh phase nahi ho, sab sahi ho jaye, and jaise the waise hi ho jaye. Main apna best dunga. Main bas yeh kahunga ki mere bolne ko yeh mat maanna ki main wahi feel karta hu — I am currently unable to express myself in any way. Bas I want ki jo bhi ho accha ho aage, and mujhko jo changes karne hain woh bata do. Tera sahi hai ki tu khud ko kitni baar adapt karwaye ki isko ab yaad aa raha hai ki sahi karna hai, phir tu normal ho jayegi, main pehle jaisa ho gaya aur phir wahi repeat hua toh tu dubara hurt hogi. Main samajhta hu, par mujhe nahi pata main kya karu iss cheez ka. Main kisi se jaan bhi nahi paa raha kya karu, kisse baat karu jo pata lage. Mujhe sach mein nahi pata ki yeh accha hai bhi ya nahi — main cheezein sahi karna chahta hu."
    ]
  }
};
