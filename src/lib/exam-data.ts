import type { CourseContext, ExamConfig, ExamSession, ExamResults, ReviewQuestion, MistakePattern } from '@/components/exam/types'

export const courseContext: CourseContext = {
  courseId: 'course-1',
  courseName: 'Organic Chemistry',
  materialsCount: 7,
  lastExamScore: 81,
  topicCount: 10,
}

export const defaultExamConfig: ExamConfig = {
  questionCount: 20,
  timeLimitMinutes: 45,
  questionTypes: ['mcq', 'short-answer'],
  difficulty: 'adaptive',
  focusWeakTopics: true,
}

export const sampleSession: ExamSession = {
  id: 'exam-48',
  courseId: 'course-1',
  courseName: 'Organic Chemistry',
  totalQuestions: 20,
  timeLimitMinutes: 45,
  timeRemainingSeconds: 1470,
  currentQuestionIndex: 6,
  questions: [
    { id: 'q-1', index: 0, type: 'mcq', text: 'Which of the following best describes the relationship between (R)-2-bromobutane and (S)-2-bromobutane?', options: [{ id: 'a', text: 'Constitutional isomers' }, { id: 'b', text: 'Enantiomers' }, { id: 'c', text: 'Diastereomers' }, { id: 'd', text: 'Meso compounds' }], selectedOptionId: 'b', textAnswer: null, flagged: false, status: 'answered' },
    { id: 'q-2', index: 1, type: 'mcq', text: 'In an SN1 reaction, the rate-determining step involves:', options: [{ id: 'a', text: 'Nucleophilic attack on the substrate' }, { id: 'b', text: 'Formation of the carbocation intermediate' }, { id: 'c', text: 'Elimination of the leaving group and nucleophilic attack simultaneously' }, { id: 'd', text: 'Proton transfer to the leaving group' }], selectedOptionId: 'b', textAnswer: null, flagged: false, status: 'answered' },
    { id: 'q-3', index: 2, type: 'short-answer', text: 'Name the product formed when 2-butene reacts with HBr in the presence of peroxides. Explain why this product forms instead of the Markovnikov product.', options: [], selectedOptionId: null, textAnswer: '1-bromobutane forms because peroxides initiate a free radical chain mechanism.', flagged: false, status: 'answered' },
    { id: 'q-4', index: 3, type: 'mcq', text: 'Which reagent would convert a ketone to a secondary alcohol?', options: [{ id: 'a', text: 'NaBH\u2084' }, { id: 'b', text: 'PCC' }, { id: 'c', text: 'KMnO\u2084' }, { id: 'd', text: 'Jones reagent' }], selectedOptionId: 'a', textAnswer: null, flagged: true, status: 'answered' },
    { id: 'q-5', index: 4, type: 'mcq', text: 'What is the major product of E2 elimination of (2R,3R)-2-bromo-3-methylpentane with a strong base?', options: [{ id: 'a', text: '2-methylpent-2-ene (trans)' }, { id: 'b', text: '3-methylpent-2-ene (cis)' }, { id: 'c', text: '3-methylpent-1-ene' }, { id: 'd', text: '2-methylpent-2-ene (cis)' }], selectedOptionId: null, textAnswer: null, flagged: true, status: 'flagged' },
    { id: 'q-6', index: 5, type: 'calculation', text: 'Calculate the degree of unsaturation for C\u2088H\u2086BrNO\u2082. Show your work.', options: [], selectedOptionId: null, textAnswer: 'IHD = 6', flagged: false, status: 'answered' },
    { id: 'q-7', index: 6, type: 'mcq', text: 'Which of the following is the strongest acid?', options: [{ id: 'a', text: 'Ethanol (pKa \u2248 16)' }, { id: 'b', text: 'Acetic acid (pKa \u2248 4.75)' }, { id: 'c', text: 'Phenol (pKa \u2248 10)' }, { id: 'd', text: 'Trifluoroacetic acid (pKa \u2248 0)' }], selectedOptionId: null, textAnswer: null, flagged: false, status: 'unanswered' },
    { id: 'q-8', index: 7, type: 'mcq', text: 'Benzene undergoes electrophilic aromatic substitution rather than addition because:', options: [{ id: 'a', text: 'The C-H bonds are too strong to break' }, { id: 'b', text: 'Substitution preserves aromatic stabilization energy' }, { id: 'c', text: 'Benzene is a saturated compound' }, { id: 'd', text: 'The \u03c0 electrons are too delocalized to react' }], selectedOptionId: null, textAnswer: null, flagged: false, status: 'unanswered' },
    { id: 'q-9', index: 8, type: 'short-answer', text: 'Explain why tert-butyl carbocation is more stable than methyl carbocation.', options: [], selectedOptionId: null, textAnswer: null, flagged: false, status: 'unanswered' },
    { id: 'q-10', index: 9, type: 'mcq', text: 'Which of the following is NOT a characteristic of SN2 reactions?', options: [{ id: 'a', text: 'Inversion of configuration' }, { id: 'b', text: 'Concerted mechanism' }, { id: 'c', text: 'Favored by polar protic solvents' }, { id: 'd', text: 'Second-order kinetics' }], selectedOptionId: null, textAnswer: null, flagged: false, status: 'unanswered' },
    { id: 'q-11', index: 10, type: 'mcq', text: 'What is the IUPAC name for CH\u2083CH(OH)CH\u2082CH\u2083?', options: [{ id: 'a', text: '2-butanol' }, { id: 'b', text: '1-methylpropanol' }, { id: 'c', text: '3-butanol' }, { id: 'd', text: 'sec-butyl alcohol' }], selectedOptionId: null, textAnswer: null, flagged: false, status: 'unanswered' },
    { id: 'q-12', index: 11, type: 'mcq', text: 'Which intermediate is formed during the bromination of an alkene?', options: [{ id: 'a', text: 'Carbocation' }, { id: 'b', text: 'Bromonium ion' }, { id: 'c', text: 'Free radical' }, { id: 'd', text: 'Carbanion' }], selectedOptionId: null, textAnswer: null, flagged: false, status: 'unanswered' },
    { id: 'q-13', index: 12, type: 'calculation', text: 'A reaction follows first-order kinetics with k = 0.025 s\u207b\u00b9. Calculate the half-life.', options: [], selectedOptionId: null, textAnswer: null, flagged: false, status: 'unanswered' },
    { id: 'q-14', index: 13, type: 'mcq', text: 'Friedel-Crafts alkylation requires which catalyst?', options: [{ id: 'a', text: 'FeBr\u2083' }, { id: 'b', text: 'AlCl\u2083' }, { id: 'c', text: 'H\u2082SO\u2084' }, { id: 'd', text: 'BF\u2083' }], selectedOptionId: null, textAnswer: null, flagged: false, status: 'unanswered' },
    { id: 'q-15', index: 14, type: 'short-answer', text: 'Describe the mechanism of Fischer esterification.', options: [], selectedOptionId: null, textAnswer: null, flagged: false, status: 'unanswered' },
    { id: 'q-16', index: 15, type: 'mcq', text: 'Which functional group has the highest IR absorption frequency?', options: [{ id: 'a', text: 'C=O stretch' }, { id: 'b', text: 'O-H stretch' }, { id: 'c', text: 'C\u2261N stretch' }, { id: 'd', text: 'C-H stretch' }], selectedOptionId: null, textAnswer: null, flagged: false, status: 'unanswered' },
    { id: 'q-17', index: 16, type: 'mcq', text: 'Grignard reagents react with which of the following?', options: [{ id: 'a', text: 'Water' }, { id: 'b', text: 'Ketones' }, { id: 'c', text: 'Esters' }, { id: 'd', text: 'All of the above' }], selectedOptionId: null, textAnswer: null, flagged: false, status: 'unanswered' },
    { id: 'q-18', index: 17, type: 'mcq', text: 'What is the hybridization of the carbon in a nitrile group (C\u2261N)?', options: [{ id: 'a', text: 'sp' }, { id: 'b', text: 'sp\u00b2' }, { id: 'c', text: 'sp\u00b3' }, { id: 'd', text: 'sp\u00b3d' }], selectedOptionId: null, textAnswer: null, flagged: false, status: 'unanswered' },
    { id: 'q-19', index: 18, type: 'long-form', text: 'Compare and contrast SN1 and SN2 reaction mechanisms.', options: [], selectedOptionId: null, textAnswer: null, flagged: false, status: 'unanswered' },
    { id: 'q-20', index: 19, type: 'mcq', text: 'Ozonolysis of an alkene followed by reductive workup produces:', options: [{ id: 'a', text: 'Alcohols' }, { id: 'b', text: 'Carboxylic acids' }, { id: 'c', text: 'Aldehydes and/or ketones' }, { id: 'd', text: 'Epoxides' }], selectedOptionId: null, textAnswer: null, flagged: false, status: 'unanswered' },
  ],
}

export const sampleResults: ExamResults = {
  examId: 'exam-47',
  courseId: 'course-1',
  courseName: 'Organic Chemistry',
  overallScore: 81,
  correctCount: 16,
  totalQuestions: 20,
  timeTaken: '34 min',
  difficulty: 'adaptive',
  topicScores: [
    { topic: 'Reaction Mechanisms', score: 90, questionCount: 5, avgTimeSeconds: 85 },
    { topic: 'Stereochemistry', score: 60, questionCount: 5, avgTimeSeconds: 130 },
    { topic: 'Spectroscopy', score: 100, questionCount: 3, avgTimeSeconds: 70 },
    { topic: 'Functional Groups', score: 75, questionCount: 4, avgTimeSeconds: 95 },
    { topic: 'Carbonyl Chemistry', score: 67, questionCount: 3, avgTimeSeconds: 120 },
  ],
  weakAreaCallouts: [
    { topic: 'Stereochemistry', score: 60, note: '2 out of 5 incorrect — consistently confused by R/S configuration assignment when multiple chiral centers are present.' },
    { topic: 'Carbonyl Chemistry', score: 67, note: '1 out of 3 incorrect — mixing up nucleophilic addition vs. nucleophilic acyl substitution conditions.' },
  ],
  mistakePatterns: [
    { id: 'pattern-1', pattern: 'You tend to confuse R/S stereochemical assignments when the molecule has more than one chiral center.', frequency: 'Detected in 4 of your last 6 exams', affectedTopics: ['Stereochemistry'] },
    { id: 'pattern-2', pattern: 'You sometimes select the correct reagent but predict the wrong product stereochemistry.', frequency: 'Detected in 3 of your last 6 exams', affectedTopics: ['Reaction Mechanisms', 'Stereochemistry'] },
  ],
}

export const mistakePatterns: MistakePattern[] = sampleResults.mistakePatterns

export const reviewQuestions: ReviewQuestion[] = [
  { id: 'q-1', index: 0, type: 'mcq', text: 'Which of the following best describes the relationship between (R)-2-bromobutane and (S)-2-bromobutane?', options: [{ id: 'a', text: 'Constitutional isomers' }, { id: 'b', text: 'Enantiomers' }, { id: 'c', text: 'Diastereomers' }, { id: 'd', text: 'Meso compounds' }], selectedOptionId: 'b', correctOptionId: 'b', isCorrect: true, topic: 'Stereochemistry', explanation: 'Enantiomers are non-superimposable mirror images that differ only in the configuration at one or more stereocenters. (R)-2-bromobutane and (S)-2-bromobutane have the same connectivity but opposite configurations at C-2, making them enantiomers.', mistakeNote: null, mistakePatternId: null },
  { id: 'q-2', index: 1, type: 'mcq', text: 'In an SN1 reaction, the rate-determining step involves:', options: [{ id: 'a', text: 'Nucleophilic attack on the substrate' }, { id: 'b', text: 'Formation of the carbocation intermediate' }, { id: 'c', text: 'Elimination and attack simultaneously' }, { id: 'd', text: 'Proton transfer to the leaving group' }], selectedOptionId: 'b', correctOptionId: 'b', isCorrect: true, topic: 'Reaction Mechanisms', explanation: 'In SN1 reactions, the rate-determining step is the unimolecular ionization — the leaving group departs to form a carbocation intermediate.', mistakeNote: null, mistakePatternId: null },
  { id: 'q-5', index: 4, type: 'mcq', text: 'What is the major product of E2 elimination of (2R,3R)-2-bromo-3-methylpentane with a strong base?', options: [{ id: 'a', text: '2-methylpent-2-ene (trans)' }, { id: 'b', text: '3-methylpent-2-ene (cis)' }, { id: 'c', text: '3-methylpent-1-ene' }, { id: 'd', text: '2-methylpent-2-ene (cis)' }], selectedOptionId: 'd', correctOptionId: 'a', isCorrect: false, topic: 'Stereochemistry', explanation: 'E2 elimination requires anti-periplanar geometry. With (2R,3R) stereochemistry, the anti-periplanar arrangement leads to the trans (E) alkene as the major product.', mistakeNote: 'You selected the cis isomer instead of trans. In E2 reactions, always draw the Newman projection to determine stereochemistry.', mistakePatternId: 'pattern-1' },
]
