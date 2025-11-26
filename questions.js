// questions.js — chứa toàn bộ câu hỏi TRUE/FALSE (95 câu) và câu hỏi tự luận

// =====================
//  I. TRUE / FALSE (95 câu)
// =====================
// Format: { id, q, a }

const questions = [
  {
    id: 1,
    q: "It is not important to explore the intention of the text because it represents the SL writer’s attitude to the subject matter.",
    a: false,
  },
  { id: 2, q: "We tend to translate sentence by sentence.", a: false },
  {
    id: 3,
    q: "When you read a text, you tend to see it on the referential level.",
    a: true,
  },
  {
    id: 4,
    q: "Word-for-word translation is not described as interlinear translation with the TL immediately below the SL words.",
    a: false,
  },
  {
    id: 5,
    q: "Free translation is usually shorter than the original by paraphrasing it.",
    a: false,
  },
  {
    id: 6,
    q: "The major challenges in translating are not grammar but lexis.",
    a: true,
  },
  {
    id: 7,
    q: "It is not necessary to translate words but sentences, ideas or messages.",
    a: false,
  },
  {
    id: 8,
    q: "If you can’t make sense of a difficult sentence, the translation problem may occur.",
    a: true,
  },
  {
    id: 9,
    q: "The text becomes authoritative if its writer is highly recognized as important in his field.",
    a: true,
  },
  {
    id: 10,
    q: "Adaptation is more often used for plays, poetry, and films.",
    a: true,
  },
  {
    id: 11,
    q: "The text itself contains the authority which indicates the status of the SL writers.",
    a: true,
  },
  {
    id: 12,
    q: "Sentence is not considered to be the unit of translating because it is the basic unit of thought.",
    a: false,
  },
  {
    id: 13,
    q: "The cohesive level deals with the structure and the moods of the text.",
    a: true,
  },
  {
    id: 14,
    q: "The naturalness in translation is easy to define but difficult to concrete about.",
    a: true,
  },
  {
    id: 15,
    q: "Semantic and communicative translations are known to be inaccurate and economy.",
    a: false,
  },
  {
    id: 16,
    q: "The naturalness in translation is difficult to define but easy to concrete about.",
    a: false,
  },
  {
    id: 17,
    q: "In consecutive interpreting situation, an interpreter gives a rendering of lengthy passages of speech after a party has finished speaking.",
    a: true,
  },
  {
    id: 18,
    q: "Many nouns, verbs, or adjectives cannot be used figuratively and thus have figurative meanings.",
    a: false,
  },
  {
    id: 19,
    q: "All unfamiliar proper names should be looked up in different sources.",
    a: true,
  },
  {
    id: 20,
    q: "The translator may reconcile with the style of the original if the texts are informative.",
    a: true,
  },
  {
    id: 21,
    q: "At the mood level, you do not have to consider the positive, negative, emotive and neutral factors.",
    a: false,
  },
  {
    id: 22,
    q: "Many nouns, verbs, or adjectives can be used figuratively and thus have figurative meanings.",
    a: true,
  },
  {
    id: 23,
    q: "It is true that all the texts have connotations and denotations.",
    a: true,
  },
  {
    id: 24,
    q: "The difficulties of word translation occur in two ways: you understand them and you find them hard to translate.",
    a: false,
  },
  {
    id: 25,
    q: "Semantic translation pursues nuances of meanings to reproduce pragmatic impact.",
    a: false,
  },
  {
    id: 26,
    q: "Simultaneous interpreters should wait for a speaker to finish a segment and pause before beginning to interpret but follow the speaker and interpret what the speaker is saying.",
    a: false,
  },
  {
    id: 27,
    q: "It is often dangerous to translate more than a sentence or two before reading the first two or three paragraphs.",
    a: true,
  },
  {
    id: 28,
    q: "Communicative translation is more likely to create equivalent effect than is semantic translation at the writer's level.",
    a: true,
  },
  {
    id: 29,
    q: "Semantic translation is over-translated while communicative translation is under-translated.",
    a: true,
  },
  {
    id: 31,
    q: "Meanings of words are determined by their collocations which may appear in compounded nouns, idioms, or lexical sets.",
    a: true,
  },
  {
    id: 32,
    q: "By studying the texts, the translator may consider different readership in a different culture.",
    a: true,
  },
  {
    id: 33,
    q: "Exploring the particular meaning of a word in its specific context is not an essential skill in translation.",
    a: false,
  },
  {
    id: 34,
    q: "Free translation is usually longer than the original text by paraphrasing it.",
    a: true,
  },
  {
    id: 35,
    q: "Meaning of a word cannot be determined by physical or material, figurative, technical, and colloquial.",
    a: false,
  },
  {
    id: 36,
    q: "When you translate informative texts and a notice and advert, naturalness is not essential.",
    a: false,
  },
  {
    id: 37,
    q: "The translation at the textual level is literal translation.",
    a: true,
  },
  {
    id: 38,
    q: "Language rules and prescriptions have no role on good writing.",
    a: false,
  },
  {
    id: 39,
    q: "The main difference between prepared translation and sight translation is speed of response.",
    a: true,
  },
  {
    id: 40,
    q: "Adaptation is not often used for plays, poetry, and films.",
    a: false,
  },
  {
    id: 41,
    q: "Polysemous words and structures can be solved by using the referential level.",
    a: true,
  },
  {
    id: 43,
    q: "Read the translation aloud to yourself cannot be an effective way for the translation revision.",
    a: false,
  },
  {
    id: 46,
    q: "Overall, the translator’s intention is not identical with that of the author of the SL text.",
    a: true,
  },
  {
    id: 48,
    q: "Language rules and prescriptions have role on good writing.",
    a: true,
  },
  {
    id: 49,
    q: "Read the translation aloud to yourself may also be an effective way for the translation revision.",
    a: true,
  },
  {
    id: 50,
    q: "At the structure level, we will not consider connective words.",
    a: false,
  },
  {
    id: 51,
    q: "Semantic translation is used for expressive texts while communicative one is for informative and vocative texts.",
    a: true,
  },
  {
    id: 52,
    q: "Language proficiency is a sufficient condition to become a good interpreter.",
    a: false,
  },
  { id: 55, q: "Grammar cannot be more versatile than lexis.", a: false },
  {
    id: 56,
    q: "It is noted that there is no best note-taking system.",
    a: true,
  },
  {
    id: 57,
    q: "There exist some complete solutions to problems of translation and interpretation described in the books of translation theories.",
    a: false,
  },
  {
    id: 58,
    q: "All unfamiliar proper names should not be looked up in different sources.",
    a: false,
  },
  {
    id: 60,
    q: "When you translate informative texts and a notice and advert, naturalness is essential.",
    a: true,
  },
  {
    id: 62,
    q: "Translation and interpretation, in nature, are the same kind of practice.",
    a: false,
  },
  {
    id: 63,
    q: "Interpreting is rendering information and ideas from one language into another language by means of speaking.",
    a: true,
  },
  {
    id: 64,
    q: "It is not true that all the texts have connotations and denotations.",
    a: false,
  },
  { id: 66, q: "Grammar can be more versatile than lexis.", a: true },
  {
    id: 68,
    q: "To check the naturalness of the translated texts, you have to disengage yourself from the SL texts and read your own works without the original texts.",
    a: true,
  },
  {
    id: 69,
    q: "The difficulties of word translation occur in two ways: you don’t understand them and you find them hard to translate.",
    a: true,
  },
  {
    id: 70,
    q: "The text becomes authoritative if its writer is not highly recognized as important in his field.",
    a: false,
  },
  {
    id: 71,
    q: "Faithful translation does not preserve the intentions of the SL writer.",
    a: false,
  },
  {
    id: 72,
    q: "Grasping the language code is a complicated and challenging task because it requires understanding cultural meanings.",
    a: true,
  },
  {
    id: 73,
    q: "Both translation and interpretation require general knowledge and ability to switch language codes.",
    a: true,
  },
  {
    id: 75,
    q: "The naturalness in translation is easy to define but difficult to concrete about.",
    a: true,
  },
  {
    id: 76,
    q: "Expressive texts should not be translated as closely as possible to the original.",
    a: false,
  },
  {
    id: 78,
    q: "Faithful translation transfers cultural words and preserves grammatical abnormality.",
    a: true,
  },
  {
    id: 79,
    q: "Translation and interpretation, in nature, are not the same kind of practice.",
    a: true,
  },
  {
    id: 80,
    q: "Grammatical problems can be due to the use of archaic forms.",
    a: true,
  },
  {
    id: 81,
    q: "The quality of writing should be considered in terms of author’s intention and subject matter.",
    a: true,
  },
  {
    id: 82,
    q: "The major challenges in translating are not lexis but grammar.",
    a: false,
  },
  {
    id: 83,
    q: "The SL word-order is preserved and words translated singly out of context in word-for-word method.",
    a: true,
  },
  {
    id: 85,
    q: "A skillful translator may visualize the referential picture when transforming SL to TL.",
    a: true,
  },
  {
    id: 86,
    q: "Grasping the language code is not complicated because it requires cultural understanding.",
    a: false,
  },
  {
    id: 87,
    q: "Translation is like an iceberg where the tip is not translation.",
    a: false,
  },
  {
    id: 88,
    q: "Exploring the particular meaning of a word in its specific context is essential.",
    a: true,
  },
  {
    id: 89,
    q: "Semantic translation is under-translated while communicative translation is over-translated.",
    a: false,
  },
  {
    id: 94,
    q: "If you make sense of a difficult sentence, the translation problem may occur.",
    a: false,
  },
  {
    id: 95,
    q: "To check the naturalness of the translated texts, you have to disengage yourself from the SL texts and read your own works without the original texts.",
    a: true,
  },
];

// =====================
//  II. ESSAY QUESTIONS (26 câu)
// =====================
// Format: { id, q, hint }

const essayQuestions = [
  {
    id: 1,
    q: "How many types of interpreting? What are they?",
    hint: "Consecutive interpreting and Simultaneous interpreting.",
  },
  {
    id: 2,
    q: "What are the purposes of reading the SL prior to the translation?",
    hint: "1. to understand what it is about 2. to analyze it from a translator's perspective",
  },
  {
    id: 3,
    q: "What are three possible types of typical readers?",
    hint: "The expert, The educated layman, The uninformed reader",
  },
  {
    id: 4,
    q: "How much time should be spent on revising the translation version?",
    hint: "Revising the translation version should be spent on 50-70%",
  },
  {
    id: 5,
    q: "What are untranslatable words?",
    hint: "...are the ones that have no ready one-to-one equivalent in the TL.",
  },
  {
    id: 6,
    q: "Which translation methods are TL-focused?",
    hint: "Adaptation, Free translation, Idiomatic translation, Communicative translation.",
  },
  {
    id: 7,
    q: "What are four text types?",
    hint: "Narrative, Description, Discussion, Dialogue",
  },
  {
    id: 8,
    q: "What are two important factors that may lead to the selection of translation method?",
    hint: "The quality of writing & the authority of the text.",
  },
  {
    id: 9,
    q: "What are the main differences of translating non-literary and literary texts in terms of connotations and denotations?",
    hint: "Literary: Connotation comes first. Non-literary: Denotation comes first because the goal is clarity & accuracy",
  },
  {
    id: 10,
    q: "What is the final stage of translating?",
    hint: "Revision",
  },
  {
    id: 11,
    q: "What are special skills for consecutive interpretation?",
    hint: "Hearing ability, Public speaking skills, Conversion skills, Memory skills",
  },
  {
    id: 12,
    q: "What are the main differences between general reading and close reading?",
    hint: "General reading to get the gist. Close reading is to analyze details (checking intention, style, context, word meanings)",
  },
  {
    id: 13,
    q: "When you encounter a problem during the translation, what should you do in the last reading?",
    hint: "Underline problem words",
  },
  {
    id: 14,
    q: "What kind of translation method is it which is considered the freest form of translation?",
    hint: "Adaptation",
  },
  {
    id: 15,
    q: "How do you do to check the naturalness of the translated texts?",
    hint: "You have to disengage yourself from the SL texts and read your own works without the original texts",
  },
  {
    id: 16,
    q: "Which translation level is important in communicative translation?",
    hint: "The natural / Level of naturalness",
  },
  {
    id: 17,
    q: "What is semantic translation aimed at?",
    hint: "Semantic translation pursues nuances of meanings to reproduce pragmatic impact.",
  },
  {
    id: 18,
    q: "How many ways do the difficulties of word translation occur? What are they?",
    hint: "2 ways: you don't understand them and you find them hard to translate.",
  },
  {
    id: 19,
    q: "What does the cohesive level deals with?",
    hint: "...deals with the structure and the moods of the text.",
  },
  {
    id: 20,
    q: "What are the main reasons for not understanding a word?",
    hint: "Not knowing all its possible meanings & its meaning depends on an unusual collocation or a reference elsewhere in the text.",
  },
  {
    id: 22,
    q: "What happens if the translation of a sentence has no problems?",
    hint: "If the translation of a sentence has no problem, it is based firmly on literal translation with only small, automatic adjustments.",
  },
  {
    id: 23,
    q: "What is consecutive interpreting?",
    hint: "Consecutive interpreting is when the interpreter gives a rendering of lengthy passages of speech after a party has finished speaking.",
  },
  {
    id: 24,
    q: "What are three main requirements of a qualified consecutive interpreter?",
    hint: "Proficiency in 2 languages & 2 cultures, Quickness of speech & mind, Strong memory & fast, accurate language conversion skills",
  },
  {
    id: 25,
    q: "How many levels are there in translation? What are they?",
    hint: "4: The textual, the referential, the cohesive, the natural.",
  },
  {
    id: 26,
    q: "How many stylistic types in the scale of formality are there? What are they?",
    hint: "8: Officialese, Official, Formal, Neutral, Informal, Colloquial, Slang, Taboo.",
  },
  {
    id: 28,
    q: "Which translation methods are SL-focused?",
    hint: "Word-for-word translation, Literal translation, Faithful translation, Semantic translation.",
  },
];
