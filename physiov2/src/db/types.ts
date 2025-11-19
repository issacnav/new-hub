import type {
  Card,
  ContentType,
  HorizontalChoices,
  Role,
  UserDeckStatus,
  VerticalChoices,
} from "@prisma/client";
// import { RawDraftContentState } from "draft-js";

export type FullCategory = {
  id: string;
  name: string;
};

export type FullImage = {
  id: string;
  url: string;
  width: number;
  height: number;
  vertical: VerticalChoices;
  horizontal: HorizontalChoices;
  maintainAspectRatio: boolean;
  deleteHash: string;
};

export type FullContent = {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  contentType: ContentType;
  categories: FullCategory[];
  thumbnail: FullImage | null;
  views: number;
  createdAt: Date;
  updatedAt: Date;
  published: boolean;
};

export type FullUser = {
  id: string;
  name: string | null;
  email: string | null;
  emailVerified: Date | null;
  image: string | null;
  role: Role;
};

export type FullNote = {
  id: string;
  deckId: string;
  createdAt: Date;
  updatedAt: Date;
  question: string;
  questionImageId: string | null;
  questionImage: FullImage | null;
  hint: string | null;
  answer: string;
  answerImageId: string | null;
  answerImage: FullImage | null;
  extras: string | null;
};

export type FullDeck = {
  id: string;
  contentId: string;
  content: FullContent;
  userId: string;
  user: FullUser;
  cards: FullNote[];
};

export type FullCard = Card & { note: FullNote };

export type FullUserDeck = {
  id: string;
  deckId: string;
  deck: FullDeck;
  userId: string;
  user: FullUser;
  answerWithTerms: boolean;
  answerWithDefinition: boolean;
  shuffle: boolean;
  order: PrismaJson.UserDeckOrderStore;
  viewStore: PrismaJson.UserDeckViewStore;
  attempt: number;
  status: UserDeckStatus;
  createdAt: Date;
  updatedAt: Date;
  finishedAt?: Date;
};

export type FullQuizQuestionOption = {
  id: string;
  value: string;
};

export type FullQuizQuestion = {
  id: string;
  quizId: string;
  createdAt: Date;
  updatedAt: Date;
  question: string;
  thumbnail: string;
  options: FullQuizQuestionOption[];
  correctOptionId: string;
  explanation: string;
};

export type FullQuizAttempt = {
  id: string;
  userId: string;
  questions: any[];
  answers: any[];
  startTime: Date;
  endTime: Date | null;
  percentage: number | null;
  isTimerOn: boolean;
  quizId: string;
};

export type FullQuiz = {
  id: string;
  contentId: string;
  content: FullContent;
  userId: string;
  user: FullUser;
  questions: FullQuizQuestion[];
  attempts: FullQuizAttempt[];
};

export type FullBlogPost = {
  id: string;
  contentId: string;
  content: FullContent;
  userId: string;
  user: FullUser;
  body: unknown;
  readingTime: number;
};

export type FullRehabPlanProtocolStep = {
  id: string;
  protocolId: string;
  createdAt: Date;
  updatedAt: Date;
  stepValues: string[];
};
export type FullRehabPlanProtocol = {
  id: string;
  rehabId: string;
  createdAt: Date;
  updatedAt: Date;
  protocolTitle: string;
  steps: FullRehabPlanProtocolStep[];
};
export type FullRehabPlan = {
  id: string;
  contentId: string;
  content: FullContent;
  userId: string;
  user: FullUser;
  protocols: FullRehabPlanProtocol[];
  body: string;
};
