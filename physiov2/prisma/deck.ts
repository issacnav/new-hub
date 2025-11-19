import { Category, ContentType, HorizontalChoices, PrismaClient, VerticalChoices } from "@prisma/client";
import { getRandCategory } from "./common";

const mockFlashCardSets = [
  {
    id: "0083be51-fd8c-4dbc-9a19-303471393aea",
    content: {
      id: "f00b99c4-91b4-4136-ab9c-c996a77fa346",
      title: "Chest Physiotherapy",
      slug: "chest-physiotherapy",
      description:
        "Chest physiotherapy is a group of physical techniques that improve lung function and help you breathe better. It can help you clear mucus from your lungs and make it easier for you to breathe.",
      thumbnail: "https://i.imgur.com/6VJAYNl.jpg",
      views: 0,
      contentType: ContentType.FLASH_CARD_SET,
    },
    questions: [
      {
        id: "5c525d37-04b3-485e-b64d-c505fc90b22f",
        question: "What is chest physiotherapy?",
        questionImage: "https://i.imgur.com/6VJAYNl.jpg",
        answer:
          "Chest physiotherapy is a group of physical techniques that improve lung function and help you breathe better. It can help you clear mucus from your lungs and make it easier for you to breathe.",
        answerImage: "https://i.imgur.com/6VJAYNl.jpg",
      },
      {
        id: "5c525d37-04b3-485e-b64d-c505fc90b22f",
        question: "Main Benefits of Chest Physiotherapy",
        questionImage: "https://i.imgur.com/6VJAYNl.jpg",
        answer:
          "Chest physiotherapy can help you clear mucus from your lungs and make it easier for you to breathe. It can also help you breathe better and improve lung function.",
        answerImage: "https://i.imgur.com/6VJAYNl.jpg",
      },
      {
        id: "5c525d37-04b3-485e-b64d-c505fc90b22f",
        question: "How does chest physiotherapy work?",
        questionImage: "https://i.imgur.com/6VJAYNl.jpg",
        answer:
          "Chest physiotherapy works by using physical techniques to improve lung function and help you breathe better. It can help you clear mucus from your lungs and make it easier for you to breathe.",
        answerImage: "https://i.imgur.com/6VJAYNl.jpg",
      },
      {
        id: "5c525d37-04b3-485e-b64d-c505fc90b22f",
        question: "Who can benefit from chest physiotherapy?",
        questionImage: "https://i.imgur.com/6VJAYNl.jpg",
        answer:
          "Chest physiotherapy can benefit people with lung conditions such as cystic fibrosis, chronic bronchitis, and asthma. It can also help people who have difficulty breathing due to other health conditions.",
        answerImage: "https://i.imgur.com/6VJAYNl.jpg",
      },
      {
        id: "5c525d37-04b3-485e-b64d-c505fc90b22f",
        question: "How often should you do chest physiotherapy?",
        questionImage: "https://i.imgur.com/6VJAYNl.jpg",
        answer:
          "The frequency of chest physiotherapy depends on your individual needs and the recommendations of your healthcare provider. Some people may need to do chest physiotherapy once a day, while others may need to do it several times a day.",
        answerImage: "https://i.imgur.com/6VJAYNl.jpg",
      },
      {
        id: "5c525d37-04b3-485e-b64d-c505fc90b22f",
        question: "What are the different types of chest physiotherapy?",
        questionImage: "https://i.imgur.com/6VJAYNl.jpg",
        answer:
          "There are several different types of chest physiotherapy, including postural drainage, chest percussion, and breathing exercises. Your healthcare provider can help you determine which type of chest physiotherapy is best for you.",
        answerImage: "https://i.imgur.com/6VJAYNl.jpg",
      },
      {
        id: "5c525d37-04b3-485e-b64d-c505fc90b22f",
        question: "What are the risks of chest physiotherapy?",
        questionImage: "https://i.imgur.com/6VJAYNl.jpg",
        answer:
          "Chest physiotherapy is generally safe, but there are some risks associated with it. These risks include discomfort, bruising, and muscle soreness. If you experience any of these side effects, be sure to talk to your healthcare provider.",
        answerImage: "https://i.imgur.com/6VJAYNl.jpg",
      },
    ],
  },
];

export const seedFlashCards = async (
  prisma: PrismaClient,
  adminId: string,
  categories: Category[],
) => {
  const flashCards = mockFlashCardSets.map((deck) => {
    return prisma.content
      .upsert({
        where: {
          contentType_slug: {
            contentType: ContentType.FLASH_CARD_SET,
            slug: deck.content.slug,
          },
        },
        update: {},
        create: {
          id: deck.content.id,
          title: deck.content.title,
          slug: deck.content.slug,
          description: deck.content.description,
          thumbnail: {
            create: {
              url: deck.content.thumbnail,
              width: 100,
              height: 100,
              horizontal: HorizontalChoices.CENTER,
              vertical: VerticalChoices.MIDDLE,
              maintainAspectRatio: true,
              deleteHash: ""
            }
          },
          views: deck.content.views,
          contentType: deck.content.contentType,
          categories: {
            connect: [
              {
                id: getRandCategory(categories).id,
              },
              {
                id: getRandCategory(categories).id,
              },
              {
                id: getRandCategory(categories).id,
              },
            ].reduce(
              (acc, curr) => {
                if (acc.findIndex((item) => item.id === curr.id) === -1) {
                  acc.push(curr);
                }
                return acc;
              },
              [] as { id: string }[],
            ),
          },
        },
      })
      .then((content) => {
        return prisma.deck.upsert({
          where: {
            id: deck.id,
          },
          update: {},
          create: {
            id: deck.id,
            userId: adminId,
            contentId: content.id,
            cards: {
              create: deck.questions.map((question) => {
                return {
                  question: question.question,
                  hint: "",
                  questionImage: {
                    create: {
                      url: question.questionImage,
                      width: 100,
                      height: 100,
                      horizontal: HorizontalChoices.CENTER,
                      vertical: VerticalChoices.MIDDLE,
                      maintainAspectRatio: true,
                      deleteHash: ""
                    }
                  },
                  answer: question.answer,
                  answerImage: {
                    create: {
                      url: question.answerImage,
                      width: 100,
                      height: 100,
                      horizontal: HorizontalChoices.CENTER,
                      vertical: VerticalChoices.MIDDLE,
                      maintainAspectRatio: true,
                      deleteHash: ""
                    }
                  },
                };
              }),
            },
          },
        });
      });
  });

  return await Promise.all(flashCards);
};
