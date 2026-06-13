export interface Verse {
  verseNumber: number;
  original: string;
  translation: string;
  meaning: string;
  commentary: string;
}

export interface Granth {
  id: string;
  title: string;
  author: string;
  description: string;
  totalVerses: number;
  verses: Verse[];
}

export const granthsData: Record<string, Granth> = {
  "yamunashtakam": {
    id: "yamunashtakam",
    title: "Yamunashtakam",
    author: "Shri Mahaprabhuji",
    description: "A profound hymn of 9 verses describing the divine grace, beauty, and power of Shri Yamunaji. It is the first of the Shodash Granths.",
    totalVerses: 9,
    verses: [
      {
        verseNumber: 1,
        original: "नमामि यमुनामहं सकलसिद्धिहेतुं मुदा\nमुरारिपदपङ्कजस्फुरदमन्दरेणूत्कटाम् ।\nतटस्थनवकाननप्रकटमोदपुष्पाम्बुना\nसुरासुरसुपूजितस्मरपितुः श्रियं बिभ्रतीम् ॥ १॥",
        translation: "I bow with joy to Shri Yamunaji, who is the source of all divine accomplishments.",
        meaning: "Her banks are filled with soft, glittering sand touched by the lotus feet of Lord Krishna (Murari). Her waters are fragrant with flowers from the fresh gardens on her banks, and she is worshipped by both gods and demons.",
        commentary: "In this first verse, Shri Mahaprabhuji establishes the supreme grace of Shri Yamunaji. She is not merely a river, but the divine form of grace who facilitates the meeting of the soul with the Supreme Lord."
      },
      {
        verseNumber: 2,
        original: "कलिन्दगिरिमस्तके पतदमन्दपूरोज्ज्वला\nविलासगमनोल्लसत्प्रकटगण्डशैलोन्नता ।\nसघोषगतिदन्तुरा समधिरूढदोलोत्तमा\nमुकुन्दरतिवर्धिनी जयति पद्मबन्धोः सुता ॥ २॥",
        translation: "Descending from the peak of Kalind Mountain, she flows with brilliant speed and splendor.",
        meaning: "Her waters swirl and roar against the rocks, appearing as if she is swaying on a swing. She is the daughter of the Sun and increases the devotee's love for Lord Mukund (Krishna).",
        commentary: "The imagery here describes both the physical flow of the river descending from the Kalind mountain and her spiritual nature of increasing devotion."
      },
      {
        verseNumber: 3,
        original: "भुवं भुवनपावनीमधिगतामनेकस्वनैः\nप्रियाभिरिव सेवितां शुकमयूरहंसादिभिः ।\nतरङ्गभुजकङ्कणप्रकटमुक्तिकावालुका\nनितम्बतटसुन्दरीं नमत कृष्णतुर्यप्रियाम् ॥ ३॥",
        translation: "She has come to earth to purify it and is served by peacocks, parrots, and swans.",
        meaning: "Her waves are like arms, her sands are like pearl bangles, and her banks are her beautiful hips. I bow to this fourth beloved of Lord Krishna.",
        commentary: "Here Shri Yamunaji is personified as a beautiful divine consort of Shri Krishna, adorned by nature."
      },
      {
        verseNumber: 4,
        original: "अनन्तगुणभूषिते शिवविरञ्चिदेवस्तुते\nघनाघननिभे सदा ध्रुवपराशराभीष्टदे ।\nविशुद्धमथुरातटे सकलगोपगोपीवृते\nकृपाजलधिसंश्रिते मम मनः सुखं भावय ॥ ४॥",
        translation: "Endowed with infinite virtues, she is praised by Shiva, Brahma, and other deities.",
        meaning: "Her hue is like dark clouds, and she fulfills the desires of devotees like Dhruva and Parashara. Surrounded by the Gopa and Gopis of Mathura, she is an ocean of grace; may she bring happiness to my mind.",
        commentary: "This verse highlights her divine supremacy, equating her dark complexion to the Lord's and acknowledging her power to grant ultimate spiritual fulfillment."
      },
      {
        verseNumber: 5,
        original: "यया चरणपद्मजा मुररिपोः प्रियं भावुका\nसमागमनतोऽभवत् सकलसिद्धिदा सेवताम् ।\nतया सदृशतामियात् कमलजासपत्नीव यत्\nहरिप्रियकलिन्दया मनसि मे सदा स्थीयताम् ॥ ५॥",
        translation: "Through her, the lotus-born (Brahma) became dear to Murari. Serving her grants all perfections.",
        meaning: "She is like a rival to Lakshmi (Kamalaja) due to her closeness to Krishna. May this beloved of Hari, the Kalindi, always dwell in my mind.",
        commentary: "The intimacy of Shri Yamunaji with the Lord is described as being unparalleled, even rivaling Shri Mahalakshmi in her ability to bestow devotion."
      },
      {
        verseNumber: 6,
        original: "नमोऽस्तु यमुने सदा तव चरित्रमत्यद्भुतं\nन जातु यमयातना भवति ते पयःपानतः ।\nयमोऽपि भगिनीसुतान् कथमु हन्ति दुष्टानपि\nप्रियो भवति सेवनात्तव हरेर्यथा गोपिकाः ॥ ६॥",
        translation: "Salutations to you, Yamuna! Your character is wonderful. Drinking your water prevents one from suffering the torments of Yamaraja.",
        meaning: "Even Yamaraja does not punish his sister's children. By serving you, one becomes dear to Hari, just as the Gopis were.",
        commentary: "A beautiful reassurance to devotees: those who seek shelter in Yamunaji are protected from the fears of death and karma, becoming dear to the Lord like the Gopis of Vraj."
      },
      {
        verseNumber: 7,
        original: "ममास्तु तव सन्निधौ तनुनवत्वमेतावता\nन दुर्लभतमा रतिर्मुररिपौ मुकुन्दप्रिये ।\nअतोऽस्तु तव लालना सुरधुनी परं सङ्गमात्\nतवैव भुवि कीर्तिता न तु कदापि पुष्टिस्थितैः ॥ ७॥",
        translation: "May I be in your presence to attain a new, divine body. Through your grace, love for Lord Krishna is not difficult to attain.",
        meaning: "You are more exalted than even the celestial Ganga; this is known to those who follow the path of grace (Pushtimarg).",
        commentary: "Here the doctrine of Pushti is explicitly mentioned. The 'divine body' refers to the spiritual transformation required to participate in the Lord's eternal pastimes."
      },
      {
        verseNumber: 8,
        original: "स्तुतिं तव करोति कः कमलजासपत्नि प्रिये\nहरेर्यदनुसेवया भवति सौख्यमामोक्षतः ।\nइयं तव कथाऽधिका सकलगोपिकासङ्गमः\nस्मरश्रमजलाणुभिः सकलगात्रजैः सङ्गमः ॥ ८॥",
        translation: "Who can truly praise you, O beloved rival of Lakshmi?",
        meaning: "Your service brings happiness beyond even liberation (Moksha). Your glory is even greater because you are united with the Gopis and participate in the divine pastimes of the Lord.",
        commentary: "In the path of grace, devotion is considered higher than liberation (Moksha). Yamunaji facilitates this highest state of divine bliss."
      },
      {
        verseNumber: 9,
        original: "तवाष्टकमिदं मुदा पठति सूरसूते सदा\nसमस्तदुरितक्षयो भवति वै मुकुन्दे रतिः ।\nतया सकलसिद्धयो मुररिपुश्च सन्तुष्यति\nस्वभावविजयो भवेद्वदति वल्लभः श्रीहरेः ॥ ९॥",
        translation: "Whoever recites this Yamunashtakam with joy will have all their sins destroyed and will attain love for Lord Mukunda (Krishna).",
        meaning: "This leads to all perfections and pleases the Lord. Shri Vallabhacharya says that one will also conquer their negative instincts (Svabhava).",
        commentary: "The Phala Shruti (fruit of recitation). Conquering one's inherent negative nature (Svabhava vijay) is considered the most difficult task, made possible only by her grace."
      }
    ]
  },
  "siddhant-rahasya": {
    id: "siddhant-rahasya",
    title: "Siddhant Rahasya",
    author: "Shri Mahaprabhuji",
    description: "The Secret Doctrine. It reveals the mantra and process of Brahmasambandh given directly by Lord Shrinathji.",
    totalVerses: 8,
    verses: [
      {
        verseNumber: 1,
        original: "श्रावणस्यामले पक्षे एकादश्यां महानिशि।\nसाक्षाद्भगवता प्रोक्तं तदक्षरशः उच्यते॥",
        translation: "On the midnight of the eleventh day of the bright fortnight of Shravan, the Lord Himself appeared before me. I will now reveal exactly what He said.",
        meaning: "Shri Mahaprabhuji is stating the exact time and circumstance of the divine revelation. The Lord appeared and gave the core tenet of the path of grace.",
        commentary: "This establishes the divine authority of the Brahmasambandh mantra. It was not conceived by human intellect but given directly by the Supreme Lord."
      },
      {
        verseNumber: 2,
        original: "ब्रह्मसंबन्धकरणात् सर्वेषां देहजीवयोः।\nसर्वदोषनिवृत्तिर्हि दोषाः पञ्चविधाः स्मृताः॥",
        translation: "Through the act of Brahma Sambandha, the impurities of the body and the soul are completely removed. These impurities are of five types.",
        meaning: "Initiation into the path (Brahma Sambandha) purifies the soul from all accumulated faults and karmic burdens, which are classified into five major categories.",
        commentary: "The connection with the Supreme transforms the ordinary soul. Without this purification, true devotion and service (Seva) cannot be performed."
      },
      {
        verseNumber: 3,
        original: "सहजा देशकालोत्था लोकवेदनिरूपिताः।\nसंयोगजाः स्पर्शजाश्च न मन्तव्या कथञ्चन॥",
        translation: "These impurities—natural, arising from place and time, defined by worldly or Vedic texts, and caused by association—should no longer be considered valid.",
        meaning: "Once a soul is dedicated to the Lord, all past, present, and future mundane impurities lose their effect.",
        commentary: "This provides immense psychological and spiritual relief to the devotee. The Lord's grace supersedes all worldly laws and karmic debts."
      },
      {
        verseNumber: 4,
        original: "अन्यथा सर्वदोषाणां न निवृत्तिः कथञ्चन।\nअसमर्पितवस्तूनां तस्माद्वर्जनमाचरेत्॥",
        translation: "Without Brahma Sambandha, these impurities can never be removed. Therefore, one should abstain from using anything that has not been offered to the Lord.",
        meaning: "Dedication is the only way to purity. Hence, a devotee must offer everything (food, wealth, actions) to God before partaking of it.",
        commentary: "This introduces the practical aspect of Pushtimarg: living a life where God is the center, and everything is first presented to Him for His pleasure."
      },
      {
        verseNumber: 5,
        original: "निवेदिभिः समर्प्यैव सर्वं कुर्यादिति स्थितिः।\nन मतं देवदेवस्य सामिभुक्तसमर्पणम्॥",
        translation: "The dedicated soul should perform all actions only after offering them to the Lord. It is not accepted by the Lord to offer Him that which has already been enjoyed.",
        meaning: "God accepts only pure, un-tasted, and un-enjoyed offerings. Giving Him leftovers or second-hand items is fundamentally against the principle of devotion.",
        commentary: "This verse emphasizes the purity of intention and action in Seva. God deserves the first and the best of everything we possess."
      },
      {
        verseNumber: 6,
        original: "तस्मादादौ सर्वकार्ये सर्ववस्तुसमर्पणम्।\nदत्तापहारवचनं तथा च सकलं हरेः॥",
        translation: "Therefore, at the beginning of every task, everything should be offered to Him first. Everything offered to Shri Hari belongs to Him.",
        meaning: "All possessions and actions are fundamentally owned by the Lord. We are merely caretakers holding them in trust for His service.",
        commentary: "This removes the ego of ownership (Ahamkara and Mamata), which is the root cause of worldly bondage."
      },
      {
        verseNumber: 7,
        original: "न ग्राह्यमिति वाक्यं हि भिन्नमार्गपरं मतम्।\nसेवकानां यथा लोके व्यवहारः प्रसिध्यति॥",
        translation: "The statement 'It is all His and thus cannot be used' refers to other paths. Just as a servant in the world performs their duty, a devotee should live in this manner.",
        meaning: "Unlike ascetic paths that forbid the use of offered items, Pushtimarg allows the devotee to partake of the Lord's Prasadam. We use things as His servants.",
        commentary: "Pushtimarg is a path of joyful acceptance (Prasadi), not dry renunciation. The world is enjoyed, but only as the grace (Prasad) of the Lord."
      },
      {
        verseNumber: 8,
        original: "तथा कार्यं समर्प्यैव सर्वेषां ब्रह्मता ततः।\nगङ्गात्वं सर्वदोषाणां गुणदोषादिवर्णना॥",
        translation: "By thus offering all actions, everything becomes divine (Brahmata). Just as impure water becomes the holy Ganga upon joining it, all faults are washed away.",
        meaning: "Surrender spiritualizes matter. Once offered, ordinary objects become divine, just as any water entering the Ganges becomes Ganges water.",
        commentary: "This is the ultimate secret (Rahasya): the transformation of the mundane into the divine through the alchemy of surrender and grace."
      }
    ]
  },
  "navratna": {
    id: "navratna",
    title: "Navratna",
    author: "Shri Mahaprabhuji",
    description: "The Nine Jewels. A profound stotram providing nine principles to alleviate anxiety and establish total trust in the Lord.",
    totalVerses: 9,
    verses: [
      {
        verseNumber: 1,
        original: "चिन्ता कापि न कार्या निवेदित्माभिः कदापीति।\nभगवानपि पुष्टिस्यो न करिष्यति लौकिकीं च गतिम्॥",
        translation: "Those who have surrendered should never worry about anything. Because you are on the path of grace, the Lord will never confine you to a worldly fate.",
        meaning: "Anxiety is contrary to the spirit of surrender. God takes full responsibility for the soul that has taken refuge in Him.",
        commentary: "Worry indicates a lack of faith. Shri Vallabhacharya assures the devotee that God's grace overrides worldly destiny."
      },
      {
        verseNumber: 2,
        original: "निवेदनं तु स्मर्तव्यं सर्वथा तादृशैर्जनैः।\nसर्वेश्वरश्च सर्वात्मा निजचेष्टां करिष्यति॥",
        translation: "Always remember your dedication. Know that the Supreme Lord is the soul of all and will act according to His own divine will for your benefit.",
        meaning: "Remembrance of the vow of surrender (Brahmasambandh) brings peace. The Lord's actions are always ultimately beneficial.",
        commentary: "The devotee's only duty is remembrance and service; the results and the management of life belong to the Supreme Lord."
      },
      {
        verseNumber: 3,
        original: "सर्वेषां प्रभुसम्बन्धो न प्रत्येकमिति स्थितिः।\nअतोऽन्यविनियोगोऽपि चिन्ता का स्वस्य सोऽपि चेत्॥",
        translation: "Everything is connected to the Lord. Even if your own worldly activities seem unrelated, there is no need to worry.",
        meaning: "The Lord is present in all situations and beings. Therefore, do not fret over circumstances that appear unspiritual; they too are His play.",
        commentary: "This grants a holistic vision where the sacred and the secular merge, and fear of worldly entanglement is removed."
      },
      {
        verseNumber: 4,
        original: "अज्ञानादथवा ज्ञानात् कृतमात्मनिवेदनम्।\nयैः कृष्णसात्कृतप्राणास्तेषां का परिदेवना॥",
        translation: "For those who have offered their souls to Krishna—whether with full understanding or not—there is no cause for sorrow.",
        meaning: "The act of surrender, even if done without deep philosophical comprehension, is accepted by the Lord's absolute grace.",
        commentary: "Grace does not depend on intellectual perfection. A simple, sincere offering of oneself is entirely sufficient."
      },
      {
        verseNumber: 5,
        original: "तथा निवेदने चिन्ता त्याज्या श्रीपुरुषोत्तमे।\nविनियोगेऽपि सा त्याज्या समर्थो हि हरिः स्वतः॥",
        translation: "Renounce all anxieties regarding your dedication and your worldly involvements. Give these worries to Shri Purushottama, for He is fully capable.",
        meaning: "Do not doubt whether your surrender was 'good enough'. Hari is omnipotent and perfectly capable of managing His devotees.",
        commentary: "It highlights the omnipotence (Samarthya) of God. Trusting His capability is the essence of Dhairya (patience)."
      },
      {
        verseNumber: 6,
        original: "लोके स्वास्थ्यं तथा वेदे हरिस्तु न करिष्यति।\nपुष्टिमार्गस्थितो यस्मात् साक्षिणो भवतखिलाः॥",
        translation: "God does not allow a devotee on the path of grace to be entangled in worldly concerns or rigid Vedic rituals.",
        meaning: "The path of grace liberates one from the anxiety of meticulously following worldly norms or complex scriptural injunctions.",
        commentary: "Pushtimarg is the path of spontaneous love, bypassing the rigidities of Karma-kanda (ritualistic actions)."
      },
      {
        verseNumber: 7,
        original: "सेवाकृतिर्गुरोराज्ञा बाधनं वा हरिच्छया।\nअतः सेवापरं चित्तं विधाय स्थीयतां सुखम्॥",
        translation: "Perform service according to the Guru's instructions. If obstacles arise, accept it as the will of Hari and remain happy.",
        meaning: "Focus entirely on Seva. Do not be perturbed by impediments; view them as part of the Lord's divine plan.",
        commentary: "Acceptance of God's will (Hari-iccha) is the key to maintaining a peaceful and joyful mind."
      },
      {
        verseNumber: 8,
        original: "चित्तोद्वेगं विधायपि हरिर्यद्यत् करिष्यति।\nतथैव तस्य लीलेति मत्वा चिन्तां द्रुतं त्यजेत्॥",
        translation: "Whatever the Lord does, even if it creates anxiety in your mind, accept it as His Leela (divine play). Immediately release all worries.",
        meaning: "Sometimes God puts devotees in difficult situations to increase their longing (Viraha) for Him. Recognize this as His playful grace.",
        commentary: "Reframing suffering or confusion as 'Leela' transforms anxiety into a deeper spiritual connection."
      },
      {
        verseNumber: 9,
        original: "तस्मात् सर्वात्मना नित्यं श्रीकृष्णः शरणं मम।\nवदद्भिरेवं सततं स्थेयमित्येव मे मतिः॥",
        translation: "Therefore, with your whole soul, always contemplate: 'Shri Krishna is my refuge.' Continually chant this; this is my firm conviction.",
        meaning: "The ultimate solution to all spiritual and worldly anxiety is the constant, heartfelt chanting of the Ashtakshara Mantra (Shri Krishna Sharanam Mama).",
        commentary: "The conclusion of the Navratna provides the most powerful tool for the Pushti devotee: absolute reliance on the holy name and refuge of Krishna."
      }
    ]
  },
  "bhakti-vardhini": {
    id: "bhakti-vardhini",
    title: "Bhakti Vardhini",
    author: "Shri Mahaprabhuji",
    description: "The text that explains how to increase devotion. It describes the stages of love: Prema, Asakti, and Vyasana.",
    totalVerses: 11,
    verses: [
      {
        verseNumber: 1,
        original: "यथा भक्तिः प्रवृद्धा स्यात्तथोपायो निरूप्यते।\nबीजदार्ढ्यप्रकारस्तु गृहे स्थित्वा स्वधर्मतः॥",
        translation: "I will explain how to increase devotion. When the seed of bhakti is firm, strengthen it by residing at home and following one's dharma.",
        meaning: "Devotion is not about abandoning the world immediately. It starts with fulfilling your duties at home while keeping the mind focused on God.",
        commentary: "Vallabhacharya grounds devotion in practical life. The home becomes the temple where the seed of love is nurtured."
      },
      {
        verseNumber: 2,
        original: "अव्यावृत्तोऽपि हरौ चित्तं श्रवणादौ न्यसेत्सदा।\nततः प्रेम तथासक्तिर्व्यसनं च यदा भवेत्॥",
        translation: "Even if busy, always fix your mind on Hari through listening and singing His praises. This leads to affection, attachment, and finally addiction.",
        meaning: "Continuous engagement with God's glories (Katha/Kirtan) evolves devotion through three stages: Prema (love), Asakti (attachment), and Vyasana (addiction/total absorption).",
        commentary: "Vyasana is the highest state in Pushtimarg—where living without God becomes impossible, akin to a severe addiction."
      },
      {
        verseNumber: 3,
        original: "बीजं तदुच्यते शास्त्रे दृढं यन्नापि नश्यति।\nस्नेहस्तथासक्तिर्व्यसनं चेति तत्र हि॥",
        translation: "When the seed of devotion is firmly established, it is indestructible. Divine love removes worldly desires.",
        meaning: "True bhakti is permanent. Once the seed sprouts into the tree of addiction to God, worldly attractions fall away naturally.",
        commentary: "Unlike worldly love which fluctuates, divine love, once established, is eternal and unshakeable."
      },
      {
        verseNumber: 4,
        original: "गृहस्थानां बाधकत्वमनात्मत्वं च भासते।\nतादृशस्यापि सततं गृहस्थानं विनाशकम्॥",
        translation: "When addicted to Krishna, one loses taste for the worldly home, seeing it as unconnected to one's true self. For such a soul, the home can be destructive.",
        meaning: "In the final stage of devotion (Vyasana), worldly responsibilities become an unbearable distraction from God.",
        commentary: "This highlights the intense state of Viraha (separation). The devotee cannot tolerate anything that takes them away from the Lord."
      },
      {
        verseNumber: 5,
        original: "त्यागे बाधकभूयस्त्वं दुःसंसर्गात् तथान्नतः।\nअतः स्थेयं हरिस्थाने तदीयैः सह तत्परैः॥",
        translation: "Improper renunciation—caused by bad company or unholy food—creates more obstacles. Therefore, reside in a place of Hari, among devoted souls.",
        meaning: "Leaving home prematurely without proper spiritual company leads to a fall. Physical proximity to devoted Vaishnavas is crucial.",
        commentary: "Satsang (good company) is the protective fortress for the growing plant of devotion."
      },
      {
        verseNumber: 6,
        original: "सेवायां वा कथायां वा यस्यासक्तिर्दृढा भवेत्।\nयावज्जीवं तस्य नाशो न क्वापि च भविष्यति॥",
        translation: "One who is deeply attached to the service of Krishna (Seva) or His discourse (Katha) never perishes throughout their life.",
        meaning: "Consistent engagement in Seva and Katha guarantees spiritual safety. Such a devotee is under the direct protection of the Lord.",
        commentary: "These are the two wings of Pushti devotion: physical service to the Swaroop, and mental absorption through His stories."
      },
      {
        verseNumber: 7,
        original: "बाधसम्भावनायां तु नैकान्ते वास इष्यते।\nइत्येवं भक्तिशास्त्रं गूढतत्त्वं निरूपितम्॥",
        translation: "If there is a risk of obstruction, do not live in isolation. Thus, the secret truth of these sacred precepts is narrated.",
        meaning: "Isolation is dangerous for a beginner. The path of grace is best walked in the company of fellow devotees. This concludes the secret doctrine of devotion.",
        commentary: "Shri Mahaprabhuji provides a highly practical and psychologically sound framework for spiritual growth."
      }
    ]
  },
  "vivek-dhairya-ashraya": {
    id: "vivek-dhairya-ashraya",
    title: "Vivek Dhairya Ashraya",
    author: "Shri Mahaprabhuji",
    description: "Wisdom, Patience, and Refuge. A practical guide on how to live in the world while maintaining an unwavering devotional spirit.",
    totalVerses: 17,
    verses: [
      {
        verseNumber: 1,
        original: "विवेकधैर्याश्रयप्रकारो मयोच्यते।\nसर्वदा सर्वभावेन भजनीयो व्रजाधिपः॥",
        translation: "I shall now explain the methods of Wisdom (Vivek), Patience (Dhairya), and Refuge (Ashraya). The Lord of Vraj is to be worshipped always and with all one's feeling.",
        meaning: "The text begins by establishing the ultimate goal: constant, loving worship of Shri Krishna, supported by the three pillars of Vivek, Dhairya, and Ashraya.",
        commentary: "These three qualities are essential to navigate the ups and downs of life without losing one's spiritual focus."
      },
      {
        verseNumber: 2,
        original: "विवेकस्तु हरिः सर्वं निजदिच्छातः करिष्यति।\nइति ज्ञात्वा सर्वथा तु तदधीनो भवेत् सदा॥",
        translation: "True Wisdom (Vivek) is knowing that Hari accomplishes everything according to His own will. Knowing this, one should always remain completely subordinate to Him.",
        meaning: "Vivek is not intellectual knowledge, but the deep realization of God's absolute sovereignty and our dependence on Him.",
        commentary: "When we accept that God is the sole doer, the ego's anxiety and the illusion of control vanish."
      },
      {
        verseNumber: 6,
        original: "धैर्यं तु त्रिर्विधाबाधसहनं जन्मतो मृतिम्।\nप्रतिकारपरित्यागो भगवद्विश्वासपूर्वकम्॥",
        translation: "Patience (Dhairya) is the ability to endure the threefold sufferings from birth to death, giving up the desire to retaliate or find worldly remedies, out of faith in God.",
        meaning: "True patience is not merely waiting, but enduring physical, mental, and spiritual pain with the absolute trust that it is God's will.",
        commentary: "In the path of grace, suffering is often seen as a purifier or a means to increase one's longing for the Lord."
      },
      {
        verseNumber: 10,
        original: "आश्रयस्तु सर्वथा सर्वभावेन हरिरव गतिर्मम।\nइति मत्वा सर्वकार्याणि तदधीनानि कारयेत्॥",
        translation: "Refuge (Ashraya) is the firm conviction that 'Hari alone is my ultimate destination in every way and with all feelings.'",
        meaning: "Total surrender means relying exclusively on God, without seeking help from other deities, humans, or one's own efforts.",
        commentary: "Ashraya is the bedrock of Pushtimarg. It is a state of fearless dependence on the Supreme."
      },
      {
        verseNumber: 14,
        original: "अन्याश्रये न कर्तव्यो न च कार्यो हरौ कदा।\nस्वार्थप्रार्थनया तस्मात् सर्वदा तं भजेत् सुधीः॥",
        translation: "One should never seek refuge in others. Nor should one pray to Hari for selfish, worldly gains. A wise person worships Him selflessly.",
        meaning: "Devotion must be pure and unmotivated. Using God as a tool to fulfill worldly desires destroys the essence of Bhakti.",
        commentary: "Pushtimarg is the path of causeless, unconditional love. We love God simply for who He is, not for what He can give us."
      },
      {
        verseNumber: 17,
        original: "एतदाश्रयणं नित्यं सर्वेषां हितकृत् कलौ।\nअन्यथा पतनं तत्र भवेदिति मतिर्मम॥",
        translation: "This path of taking refuge is constantly beneficial to everyone, especially in the Kali Yuga. Otherwise, a downfall is certain; this is my conviction.",
        meaning: "In the current age of spiritual darkness (Kali Yuga), complex rituals and rigid disciplines are impossible. Only absolute surrender to Krishna works.",
        commentary: "Shri Mahaprabhuji concludes with a powerful assertion of the supremacy and necessity of Ashraya (surrender) for modern humanity."
      }
    ]
  },
  "chatusshloki": {
    id: "chatusshloki",
    title: "Chatusshloki",
    author: "Shri Mahaprabhuji",
    description: "Four Verses on the essence of devotion. It emphasizes that Krishna is the only ultimate reality to be worshipped.",
    totalVerses: 4,
    verses: [
      {
        verseNumber: 1,
        original: "सर्वदा सर्वभावेन भजनीयो व्रजाधिपः।\nस्वस्यायमेव धर्मो हि नान्यः क्वापि कदाचन॥",
        translation: "The Lord of Vraj (Shri Krishna) should be worshipped always and with all one's feeling. This alone is one's dharma; there is no other, anywhere, at any time.",
        meaning: "The sole purpose and duty of the soul is the continuous, loving worship of Krishna. All other religious duties are secondary or illusory.",
        commentary: "This verse distills the entire philosophy of Pushtimarg into a single, absolute command of single-minded devotion."
      },
      {
        verseNumber: 2,
        original: "एवं सदा स्मरन् कृष्णं तद्वाक्यानि च सर्वशः।\nतदधीनो भवेत् सर्वं स करिष्यति नेतरः॥",
        translation: "Constantly remembering Krishna and His words in every way, one should become entirely subordinate to Him. He will do everything; no one else can.",
        meaning: "Absolute trust in the words of the Lord (as spoken in the Gita) and complete reliance on His actions.",
        commentary: "It reiterates the theme of Ashraya. The devotee must drop all anxieties about the future and trust the Supreme Doer."
      },
      {
        verseNumber: 3,
        original: "तस्मात् सर्वात्मना नित्यं श्रीकृष्णः शरणं मम।\nवदद्भिरेवं सततं स्थेयमित्येव मे मतिः॥",
        translation: "Therefore, with all one's soul, one should constantly say, 'Shri Krishna is my refuge.' One should remain steadfast in this; this is my firm conviction.",
        meaning: "The chanting of the Ashtakshara Mantra is the ultimate protection and the highest spiritual practice.",
        commentary: "The holy name is non-different from the Lord Himself. Taking refuge in His name is the highest form of surrender."
      },
      {
        verseNumber: 4,
        original: "अन्तःकरणप्रबोधे तु सर्वं स्पष्टं भविष्यति।\nइति श्रीवल्लभाचार्यविरचितं चतुःश्लोकी सम्पूर्णम्॥",
        translation: "When the inner consciousness awakens, everything will become clear.",
        meaning: "Spiritual truths cannot be grasped merely by the intellect. They require an inner awakening facilitated by the Lord's grace.",
        commentary: "A fitting conclusion. Intellectual study is insufficient; it is the grace-fueled awakening of the heart that reveals the truth of devotion."
      }
    ]
  }
};
