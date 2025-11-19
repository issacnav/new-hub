"use server";

import db from "@/db";
import { validateSession } from "../User/actions";

export async function getStatistics() {
  const user = await validateSession();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const lastWeek = new Date(today);
  lastWeek.setDate(today.getDate() - 6);

  const records = await db.quizAttemptChoices.findMany({
    where: {
      action_date: {
        gte: lastWeek,
        lt: new Date(today.getTime() + 24 * 60 * 60 * 1000),
      },
      userId: user?.id,
    },
  });

  const choicesCountArray = new Array(7).fill(0);
  records.forEach((record) => {
    const recordDate = new Date(record.action_date);
    recordDate.setHours(0, 0, 0, 0);

    const dayIndex = Math.floor(
      (recordDate.getTime() - lastWeek.getTime()) / (1000 * 60 * 60 * 24),
    );

    choicesCountArray[dayIndex] += record.choices_count;
  });

  return choicesCountArray;
}
