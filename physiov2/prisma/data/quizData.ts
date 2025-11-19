import { v4 } from "uuid";

const quizOne = async () => {
  const id = v4();
  const contentId = v4();
  const data = {
    id,
    content: {
      id: contentId,
      title: "Anatomy",
      description: "Test your knowledge on the human anatomy",
      slug: "anatomy",
      thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
    },
    questions: () => {
      const qs = [];
      let correctOptionId = v4();
      qs.push({
        question:
          "Which muscle is responsible for abduction of the shoulder joint?",
        thumbnail: "https://i.imgur.com/P9fxMPs.jpeg",
        options: {
          [correctOptionId]: "Deltoid",
          [v4()]: "Pectoralis major",
          [v4()]: "Latissimus dorsi",
          [v4()]: "Teres major",
        },
        correctOptionId: correctOptionId,
        explanation:
          "The deltoid muscle is primarily responsible for shoulder abduction, as it attaches to the deltoid tuberosity of the humerus and when contracted, it pulls the arm away from the body.",
      }),
        (correctOptionId = v4());
      qs.push({
        question: "What is the primary action of the supraspinatus muscle?",
        thumbnail: "https://i.imgur.com/P9fxMPs.jpeg",
        options: {
          [v4()]: "Shoulder flexion",
          [v4()]: "Shoulder extension",
          [correctOptionId]: "Shoulder abduction",
          [v4()]: "Shoulder adduction",
        },
        correctOptionId,
        explanation:
          "The supraspinatus muscle is located above the spine of the scapula and is involved in initiating shoulder abduction by stabilizing the humeral head in the glenoid cavity during arm elevation.",
      });
      correctOptionId = v4();
      qs.push({
        question: "Which nerve innervates the deltoid muscle?",
        thumbnail: "https://i.imgur.com/P9fxMPs.jpeg",
        options: {
          [correctOptionId]: "Axillary nerve",
          [v4()]: "Musculocutaneous nerve",
          [v4()]: "Radial nerve",
          [v4()]: "Ulnar nerve",
        },
        correctOptionId,
        explanation:
          "The axillary nerve innervates the deltoid muscle, providing motor function to it. Damage to this nerve can result in weakness or paralysis of the deltoid muscle.",
      });
      correctOptionId = v4();
      qs.push({
        question: "What is the primary function of the teres major muscle?",
        thumbnail: "https://i.imgur.com/P9fxMPs.jpeg",
        options: {
          [correctOptionId]: "Shoulder adduction",
          [v4()]: "Shoulder abduction",
          [v4()]: "Shoulder flexion",
          [v4()]: "Shoulder extension",
        },
        correctOptionId,
        explanation:
          "The teres major muscle assists in shoulder adduction by pulling the humerus towards the body's midline when contracted.",
      });
      correctOptionId = v4();
      qs.push({
        question: "Which structure forms the roof of the shoulder joint?",
        thumbnail: "https://i.imgur.com/P9fxMPs.jpeg",
        options: {
          [v4()]: "Acromion process",
          [v4()]: "Glenoid labrum",
          [v4()]: "Coracoid process",
          [correctOptionId]: "Coracoacromial ligament",
        },
        correctOptionId,
        explanation:
          "The coracoacromial ligament forms the roof of the shoulder joint, providing stability and support to the structures within the joint.",
      });
      correctOptionId = v4();
      qs.push({
        question: "What is the primary action of the subscapularis muscle?",
        thumbnail: "https://i.imgur.com/P9fxMPs.jpeg",
        options: {
          [v4()]: "Shoulder abduction",
          [v4()]: "Shoulder adduction",
          [correctOptionId]: "Shoulder internal rotation",
          [v4()]: "Shoulder external rotation",
        },
        correctOptionId,
        explanation:
          "The subscapularis muscle is a powerful internal rotator of the shoulder joint, as it originates from the subscapular fossa of the scapula and inserts onto the lesser tubercle of the humerus.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Which ligament stabilizes the anterior aspect of the shoulder joint?",
        thumbnail: "https://i.imgur.com/P9fxMPs.jpeg",
        options: {
          [v4()]: "Coracoclavicular ligament",
          [correctOptionId]: "Glenohumeral ligament",
          [v4()]: "Coracoacromial ligament",
          [v4()]: "Acromioclavicular ligament",
        },
        correctOptionId,
        explanation:
          "The glenohumeral ligament, comprising superior, middle, and inferior parts, reinforces the anterior aspect of the shoulder joint, providing stability during movements such as abduction and external rotation.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "The long head of the biceps brachii muscle originates from which structure?",
        thumbnail: "https://i.imgur.com/P9fxMPs.jpeg",
        options: {
          [v4()]: "Coracoid process",
          [v4()]: "Glenoid fossa",
          [correctOptionId]: "Supraglenoid tubercle",
          [v4()]: "Acromion process",
        },
        correctOptionId,
        explanation:
          "The long head of the biceps brachii muscle originates from the supraglenoid tubercle of the scapula, while the short head originates from the coracoid process.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Which muscle is primarily responsible for shoulder extension?",
        thumbnail: "https://i.imgur.com/P9fxMPs.jpeg",
        options: {
          [v4()]: "Deltoid",
          [v4()]: "Pectoralis major",
          [correctOptionId]: "Latissimus dorsi",
          [v4()]: "Teres major",
        },
        correctOptionId,
        explanation:
          "The latissimus dorsi muscle, originating from the thoracolumbar fascia, iliac crest, and lower ribs, is a powerful extensor of the shoulder joint when it contracts.",
      });
      correctOptionId = v4();
      qs.push({
        question: "Which nerve innervates the teres major muscle?",
        thumbnail: "https://i.imgur.com/P9fxMPs.jpeg",
        options: {
          [v4()]: "Axillary nerve",
          [v4()]: "Musculocutaneous nerve",
          [v4()]: "Radial nerve",
          [correctOptionId]: "Lower subscapular nerve",
        },
        correctOptionId,
        explanation:
          "The lower subscapular nerve innervates the teres major muscle along with the subscapularis muscle. Damage to this nerve can result in weakness in shoulder adduction and internal rotation.",
      });
      return qs;
    },
  };

  return data;
};

const quizTwo = async () => {
  const id = v4();
  const contentId = v4();
  const data = {
    id,
    content: {
      id: contentId,
      title: "Biomechanics",
      description: "Test your knowledge on biomechanics.",
      slug: "biomechanics",
      thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
    },
    questions: () => {
      const qs = [];
      let correctOptionId = v4();
      qs.push({
        question:
          "What term refers to the study of the mechanics of living organisms and the application of engineering principles to understand biological systems?",
        thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
        options: {
          [v4()]: "Anthropometry",
          correctOptionId: "Biomechanics",
          [v4()]: "Kinesiology",
          [v4()]: "Physiology",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Biomechanics specifically focuses on the mechanical aspects of biological systems, including structure, function, and movement.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Which of the following is NOT a primary focus area of biomechanics?",
        thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
        options: {
          [v4()]: "Kinematics",
          [v4()]: "Kinetics",
          [correctOptionId]: "Thermodynamics",
          [v4()]: "Statics",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Biomechanics primarily concerns itself with the study of motion (kinematics) and the forces causing motion (kinetics), along with statics, but not thermodynamics, which deals with heat and energy transfer.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Which biomechanical principle states that an object will remain at rest or in uniform motion unless acted upon by an external force?",
        thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
        options: {
          [correctOptionId]:
            "Newton's First Law of Motion",
          [v4()]:
            "Newton's Second Law of Motion",
          [v4()]:
            "Newton's Third Law of Motion",
          [v4()]: "Archimedes' Principle",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Newton's First Law, also known as the law of inertia, describes the tendency of objects to maintain their state of motion unless acted upon by an external force.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "In biomechanics, what term describes the point around which a body's mass is evenly distributed, providing balance and stability?",
        thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
        options: {
          [correctOptionId]: "Center of gravity",
          [v4()]: "Axis of rotation",
          [v4()]: "Moment arm",
          [v4()]: "Lever arm",
        },
        correctOptionId: correctOptionId,
        explanation:
          "The center of gravity is the point where the entire weight of the body is considered to act, crucial for balance and stability in various movements.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Which of the following is an example of a vector quantity in biomechanics?",
        thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
        options: {
          [v4()]: "Speed",
          [v4()]: "Distance",
          [v4()]: "Mass",
          [correctOptionId]: "Force",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Force, like velocity and acceleration, is a vector quantity as it has both magnitude and direction, unlike scalar quantities such as speed and distance.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "What term describes the study of forces that act on the body during movement?",
        thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
        options: {
          [v4()]: "Kinematics",
          correctOptionId: "Kinetics",
          [v4()]: "Dynamics",
          [v4()]: "Statics",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Kinetics is the branch of biomechanics that deals with the forces causing motion or maintaining equilibrium in the body, distinct from kinematics, which focuses on motion without considering its causes.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Which biomechanical concept describes the change in linear or angular motion per unit of time?",
        thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
        options: {
          [v4()]: "Velocity",
          [correctOptionId]: "Acceleration",
          [v4()]: "Momentum",
          [v4()]: "Inertia",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Acceleration measures the rate of change of velocity over time, whether in linear or angular motion, providing insight into changes in speed or direction.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Which law of biomechanics states that the internal force of a muscle contraction must exceed the external force to produce movement?",
        thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
        options: {
          [v4()]: "Hooke's Law",
          [v4()]: "Pascal's Principle",
          [v4()]: "Bernoulli's Principle",
          [correctOptionId]: "Hill's Muscle Model",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Hill's Muscle Model describes the relationship between the force generated by a muscle and the external load it must overcome for movement, integral to understanding muscle mechanics.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "What biomechanical term describes the resistance encountered by an object moving through a fluid?",
        thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
        options: {
          [v4()]: "Inertia",
          [v4()]: "Friction",
          [correctOptionId]: "Drag",
          [v4()]: "Tension",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Drag is the force opposing the motion of an object through a fluid (liquid or gas), which is relevant in various biomechanical contexts such as swimming or air resistance in sports.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Which biomechanical concept refers to the distribution of forces within a body or structure that influences its stability and deformation?",
        thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
        options: {
          [v4()]: "Strain",
          correctOptionId: "Stress",
          [v4()]: "Yield strength",
          [v4()]: "Resilience",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Stress represents the internal distribution of forces within a body or structure, crucial for understanding how materials respond to applied loads and their potential for deformation or failure.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Which of the following is an example of a quantitative research problem?",
        thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
        options: {
          [v4()]:
            "Exploring the impact of social media on mental health.",
          [correctOptionId]:
            "Investigating the relationship between height and weight.",
            [v4()]:
            "Understanding the experience of bullying among teenagers.",
            [v4()]:
            "Examining the cultural significance of traditional dances.",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Quantitative research involves numerical data analysis to establish relationships or patterns, such as measuring the correlation between height and weight.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "What type of research problem focuses on understanding human experiences and perceptions?",
        thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
        options: {
          [correctOptionId]: "Qualitative",
          [v4()]: "Quantitative",
          [v4()]: "Mixed-methods",
          [v4()]: "Experimental",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Qualitative research explores subjective experiences, feelings, and perceptions through methods like interviews or observations, focusing on understanding rather than measurement.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "In a study examining the effectiveness of a new teaching method on student performance, what type of data would likely be collected?",
        thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
        options: {
          [v4()]: "Descriptive",
          [v4()]: "Categorical",
          [correctOptionId]: "Quantitative",
          [v4()]: "Qualitative",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Quantitative data involves numerical measurements and statistical analysis, suitable for assessing the impact of variables like teaching methods on performance.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Which research problem aims to identify trends, patterns, or relationships using numerical data?",
        thumbnail: "https://i.imgur.com/p9fxmps.jpeg",
        options: {
          [v4()]: "Explanatory",
          [v4()]: "Exploratory",
          [correctOptionId]: "Descriptive",
          [v4()]: "Phenomenological",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Descriptive research focuses on describing characteristics of a population or phenomenon, often through numerical summaries, without necessarily exploring causal relationships.",
      });
      return qs;
    }
  };
  return data;
};

const quizThree = async () => {
  const id = v4();
  const contentId = v4();
  const data = {
    id,
    content: {
      id: contentId,
      title: "Neurology",
      description:
        "Test your knowledge on the nervous system and neurological disorders.",
      slug: "neurology",
      thumbnail: "https://imgur.com/Uxfc63T",
    },
    questions: () => {
      const qs = [];
      let correctOptionId = v4();
      qs.push({
        question:
          "Which neurotransmitter is primarily associated with mood regulation?",
        thumbnail: "https://imgur.com/Uxfc63T",
        options: {
          [v4()]: "Dopamine",
          [correctOptionId]: "Serotonin",
          [v4()]: "Acetylcholine",
          [v4()]: "GABA",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Serotonin plays a crucial role in mood regulation, with imbalances linked to conditions like depression and anxiety.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Which part of the brain is responsible for regulating vital functions such as breathing and heart rate?",
        thumbnail: "https://imgur.com/Uxfc63T",
        options: {
          [v4()]: "Cerebellum",
          [v4()]: "Hypothalamus",
          [correctOptionId]: "Brainstem",
          [v4()]: "Thalamus",
        },
        correctOptionId: correctOptionId,
        explanation:
          "The brainstem, including the medulla oblongata, regulates essential autonomic functions like breathing and heart rate.",
      });
      correctOptionId = v4();
      qs.push( {
        question:
          "Damage to which area of the brain is most likely to result in aphasia?",
        thumbnail: "https://imgur.com/Uxfc63T",
        options: {
          [v4()]: "Occipital lobe",
          [correctOptionId]: "Temporal lobe",
          [v4()]: "Frontal lobe",
          [v4()]: "Parietal lobe",
        },
        correctOptionId: correctOptionId,
        explanation:
          "The temporal lobe, particularly areas such as Wernicke's area, is crucial for language comprehension and damage can lead to aphasia.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "The primary motor cortex is located in which cerebral hemisphere?",
        thumbnail: "https://imgur.com/Uxfc63T",
        options: {
          [correctOptionId]: "Left",
          [v4()]: "Right",
          [v4()]: "Both",
          [v4()]: "Neither",
        },
        correctOptionId: correctOptionId,
        explanation:
          "The primary motor cortex, responsible for voluntary movement, is predominantly found in the left cerebral hemisphere, controlling the contralateral side of the body.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Which neurotransmitter is associated with the regulation of sleep-wake cycles?",
        thumbnail: "https://imgur.com/Uxfc63T",
        options: {
          [v4()]: "Glutamate",
          [v4()]: "Norepinephrine",
          [v4()]: "Histamine",
          correctOptionId: "Melatonin",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Melatonin, synthesized by the pineal gland, regulates the sleep-wake cycle, with higher levels promoting sleep.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Parkinson's disease is primarily characterized by the degeneration of neurons that produce which neurotransmitter?",
        thumbnail: "https://imgur.com/Uxfc63T",
        options: {
          [correctOptionId]: "Dopamine",
          [v4()]: "Serotonin",
          [v4()]: "Acetylcholine",
          [v4()]: "GABA",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Parkinson's disease involves the loss of dopamine-producing neurons in the substantia nigra, leading to motor symptoms.",
      });
      correctOptionId = v4();
      qs.push({
        question: "The myelin sheath is primarily composed of which substance?",
        thumbnail: "https://imgur.com/Uxfc63T",
        options: {
          [v4()]: "Cholesterol",
          [v4()]: "Phospholipids",
          [v4()]: "Proteins",
          [correctOptionId]: "Fatty acids",
        },
        correctOptionId: correctOptionId,
        explanation:
          "The myelin sheath, an insulating layer around axons, is primarily composed of fatty acids, essential for efficient nerve signal transmission.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "The limbic system is primarily associated with which functions?",
        thumbnail: "https://imgur.com/Uxfc63T",
        options: {
          [v4()]: "Motor control",
          [correctOptionId]: "Memory and emotion",
          [v4()]: "Vision and hearing",
          [v4()]: "Language processing",
        },
        correctOptionId: correctOptionId,
        explanation:
          "The limbic system, including structures like the hippocampus and amygdala, is crucial for memory formation and emotional regulation.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Which imaging technique uses strong magnetic fields and radio waves to generate detailed images of the brain's structure and activity?",
        thumbnail: "https://imgur.com/Uxfc63T",
        options: {
          [v4()]: "CT scan",
          [v4()]: "PET scan",
          [correctOptionId]: "MRI",
          [v4()]: "EEG",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Magnetic Resonance Imaging (MRI) utilizes strong magnetic fields and radio waves to produce detailed images of the brain's anatomy and function.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Which part of the brain is responsible for coordinating fine motor movements and maintaining balance and posture?",
        thumbnail: "https://imgur.com/Uxfc63T",
        options: {
          [correctOptionId]: "Cerebellum",
          [v4()]: "Hypothalamus",
          [v4()]: "Corpus callosum",
          [v4()]: "Thalamus",
        },
        correctOptionId: correctOptionId,
        explanation:
          "The cerebellum plays a crucial role in coordinating voluntary movements and maintaining balance and posture.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "Huntington's disease is primarily associated with the degeneration of neurons in which part of the brain?",
        thumbnail: "https://imgur.com/Uxfc63T",
        options: {
          [v4()]: "Cerebellum",
          [correctOptionId]: "Basal ganglia",
          [v4()]: "Hippocampus",
          [v4()]: "Thalamus",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Huntington's disease involves the degeneration of neurons in the basal ganglia, leading to motor and cognitive impairments.",
      });
      correctOptionId = v4();
      qs.push({
        question:
          "The neurotransmitter acetylcholine is primarily associated with which type of nerve fibers?",
        thumbnail: "https://imgur.com/Uxfc63T",
        options: {
          [v4()]: "Afferent",
          [correctOptionId]: "Efferent",
          [v4()]: "Interneurons",
          [v4()]: "Glial cells",
        },
        correctOptionId: correctOptionId,
        explanation:
          "Acetylcholine is primarily associated with efferent nerve fibers, transmitting signals from the central nervous system to muscles and glands.",
      });
      return qs;
    }
  };
  return data;
};

export const quizzes = async () => {
  const data = [];

  const { questions, ...quizOneData } = await quizOne();

  data.push({
    ...quizOneData,
    questions: questions(),
  });

  const { questions: questionsTwo, ...quizTwoData } = await quizTwo();

  data.push({
    ...quizTwoData,
    questions: questionsTwo(),
  });

  const { questions: questionsThree, ...quizThreeData } = await quizThree();

  data.push({
    ...quizThreeData,
    questions: questionsThree(),
  });

  return data;
};
