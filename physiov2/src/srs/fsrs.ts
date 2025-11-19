import { CardType, CardRating, Card } from "@prisma/client";
import {
  createEmptyCard,
  fsrs,
  generatorParameters,
  Card as FSRSCard,
  State,
  Grade,
  Rating,
} from "ts-fsrs";
import {
  createReviewLog,
  updateCard,
  lastReviewDateForCard,
} from "@/db/Flashcard";

function cardTypeToFsrsState(type: CardType): State {
  switch (type) {
    case CardType.NEW:
      return State.New;
    case CardType.LEARNING:
      return State.Learning;
    case CardType.RELEARNING:
      return State.Relearning;
    case CardType.REVIEW:
      return State.Review;
    default:
      throw Error(`unhandled card type: ${type}`);
  }
}

function fsrsStateToCardType(state: State): CardType {
  switch (state) {
    case State.New:
      return CardType.NEW;
    case State.Learning:
      return CardType.LEARNING;
    case State.Relearning:
      return CardType.RELEARNING;
    case State.Review:
      return CardType.REVIEW;
  }
}

function fsrsGradeToCardRating(rating: Rating): CardRating {
  switch (rating) {
    case Rating.Manual:
      return CardRating.MANUAL;
    case Rating.Again:
      return CardRating.AGAIN;
    case Rating.Hard:
      return CardRating.HARD;
    case Rating.Good:
      return CardRating.GOOD;
    case Rating.Easy:
      return CardRating.EASY;
  }
}

export function cardRatingToFsrsGrade(rating: CardRating): Rating {
  switch (rating) {
    case CardRating.MANUAL:
      return Rating.Manual;
    case CardRating.AGAIN:
      return Rating.Again;
    case CardRating.HARD:
      return Rating.Hard;
    case CardRating.GOOD:
      return Rating.Good;
    case CardRating.EASY:
      return Rating.Easy;
  }
}

export function confidenceToGrade(confidence: 1 | 2 | 3 | 4): Grade {
  switch (confidence) {
    case 1:
      return Rating.Again;
    case 2:
      return Rating.Hard;
    case 3:
      return Rating.Good;
    case 4:
      return Rating.Easy;
  }
}

export function gradeToConfidence(grade: Grade): 1 | 2 | 3 | 4 {
  switch (grade) {
    case Rating.Again:
      return 1;
    case Rating.Hard:
      return 2;
    case Rating.Good:
      return 3;
    case Rating.Easy:
      return 4;
  }
}

async function flashcardToFsrsCard(card: Card): Promise<FSRSCard> {
  const fsrsCard = createEmptyCard();
  fsrsCard.state = cardTypeToFsrsState(card.type);
  if (fsrsCard.due) {
    card.due = fsrsCard.due;
  }
  fsrsCard.reps = fsrsCard.reps;
  fsrsCard.lapses = fsrsCard.lapses;
  fsrsCard.stability = fsrsCard.stability;
  fsrsCard.difficulty = fsrsCard.difficulty;
  fsrsCard.last_review = (await lastReviewDateForCard(card.id)) ?? undefined;

  return fsrsCard;
}

/**
 * Update scheduling-related fields in `card` using FSRS given that the button `grade` was pressed.
 */
export async function answerCard(card: Card, grade: Grade, timeSpent: number, userId: string) {
  const params = generatorParameters({ enable_fuzz: true });
  const f = fsrs(params);
  let fsrsCard = await flashcardToFsrsCard(card);
  const schedulingCards = f.repeat(fsrsCard, new Date());
  const scheduled = schedulingCards[grade];
  fsrsCard = scheduled.card;
  card.type = fsrsStateToCardType(fsrsCard.state);
  card.due = fsrsCard.due;
  card.interval = fsrsCard.scheduled_days;
  card.reps = fsrsCard.reps;
  card.lapses = fsrsCard.lapses;
  card.stability = fsrsCard.stability;
  card.difficulty = fsrsCard.difficulty;
  await updateCard(card);
  await createReviewLog(
    card.id,
    fsrsGradeToCardRating(scheduled.log.rating),
    fsrsStateToCardType(scheduled.log.state),
    scheduled.log.due,
    scheduled.log.stability,
    scheduled.log.difficulty,
    scheduled.log.elapsed_days,
    timeSpent,
    userId,
  );
}
