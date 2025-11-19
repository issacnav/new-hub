import Image from "next/image";
import Card from "@/components/dashboard/my-dashboard/Card";
import { HeadingTwo } from "../../../components/Native/Heading/HeadingTwo";
import MyChart from "@/components/dashboard/blogs/MyChart";

export default function MyDashboard() {
  return (
    <div className="flex flex-col gap-5 px-[38px] py-8">
      <div className="flex gap-5">
        <Card color="bg-green-500">
          <div className="flex items-center gap-5 px-8 py-5">
            <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-green-500 bg-opacity-20">
              <Image
                width={28}
                height={28}
                src="/icons/portfolio 1.svg"
                alt={""}
              />
            </div>

            <div className="flex flex-col">
              <HeadingTwo>234</HeadingTwo>
              <div className="text-[12px] text-black-400">
                Flashcards completed
              </div>
            </div>
          </div>
        </Card>

        <Card color="bg-purple-500">
          <div className="flex items-center gap-5 px-8 py-5">
            <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-green-500 bg-opacity-20">
              <Image
                width={28}
                height={28}
                src="/icons/portfolio 1.svg"
                alt={""}
              />
            </div>

            <div className="flex flex-col">
              <HeadingTwo>29</HeadingTwo>
              <div className="text-[12px] text-black-400">Quiz completed</div>
            </div>
          </div>
        </Card>

        <Card color="bg-pink-200">
          <div className="flex items-center gap-5 px-8 py-5">
            <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-green-500 bg-opacity-20">
              <Image
                width={28}
                height={28}
                src="/icons/portfolio 1.svg"
                alt={""}
              />
            </div>

            <div className="flex flex-col">
              <HeadingTwo>12</HeadingTwo>
              <div className="text-[12px] text-black-400">Quiz won</div>
            </div>
          </div>
        </Card>

        <Card color="bg-orange-500">
          <div className="flex items-center gap-5 px-8 py-5">
            <div className="flex h-[56px] w-[56px] items-center justify-center rounded-full bg-green-500 bg-opacity-20">
              <Image
                width={28}
                height={28}
                src="/icons/portfolio 1.svg"
                alt={""}
              />
            </div>

            <div className="flex flex-col">
              <HeadingTwo>200</HeadingTwo>
              <div className="text-[12px] text-black-400">Longest Steak</div>
            </div>
          </div>
        </Card>
      </div>

      <div className="flex h-auto flex-col rounded-lg bg-white">
        <div className="rounded-rl-lg flex justify-between rounded-tl-lg bg-blue-200 p-6">
          <div className="text-[24px] font-semibold text-black-500">
            Performance over time
          </div>

          <div className="flex gap-[52px] text-[14px]">
            <div className="flex items-center gap-2">
              <div className="h-[11px] w-[11px] rounded-full bg-green-500" />
              <span>Flash cards</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="h-[11px] w-[11px] rounded-full bg-pink-200" />
              <span>Quiz</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-black-300">Sort by</span>
              <select
                className="h-[35px] min-w-[92px] cursor-pointer rounded-xl border border-black-200 p-0 px-2"
                defaultValue={"daily"}
              >
                <option value="daily">Daily</option>
                <option value="daily">Weekly</option>
                <option value="daily">Monthly</option>
                <option value="daily">Yearly</option>
              </select>
            </div>
          </div>
        </div>

        <div>
          <MyChart />
        </div>
      </div>

      <div className="flex gap-5">
        <div className="flex flex-grow flex-col rounded-lg bg-white">
          <div className="rounded-rl-lg flex justify-between rounded-tl-lg bg-blue-200">
            <div className="py-6 pl-8 text-[24px] font-semibold text-black-500">
              Activity tracker
            </div>

            <div className="flex items-center">
              <div className="text-black-200">Showing:</div>

              <div className="rounded-lg border border-black-200">
                date picker here
              </div>
            </div>
          </div>

          <div className="flex flex-grow flex-col">
            <div className="ml-[78px] flex gap-5 pt-6">
              <div className="flex-grow pb-[11px] text-[14px] font-medium text-black-500">
                January
              </div>

              <div className="flex-grow pb-[11px] text-[14px] font-medium text-black-500">
                February
              </div>

              <div className="flex-grow pb-[11px] text-[14px] font-medium text-black-500">
                March
              </div>
            </div>

            <div className="flex flex-grow">
              <div className="flex w-[78px] flex-col items-center justify-center gap-4 py-5 pl-6">
                <div>Mon</div>
                <div>Tue</div>
                <div>Web</div>
                <div>Thu</div>
                <div>Fri</div>
                <div>Sat</div>
                <div>Sun</div>
              </div>

              <div className="flex flex-grow gap-4 border-b border-t border-black-200 py-5 pr-[56px]">
                <div className="flex w-1/3 flex-col gap-[8px] rounded-lg">
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                </div>

                <div className="flex w-1/3 flex-col gap-[8px] rounded-lg">
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                </div>

                <div className="flex w-1/3 flex-col gap-[8px] rounded-lg">
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                  <div className="flex w-full justify-between">
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                    <div className="h-8 w-8 rounded-lg bg-purple-500"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex h-[63px] items-center justify-between px-8">
            <div className="text-black">Learn about your activity each day</div>

            <div className="flex items-center gap-3">
              <div className="text-black">Less</div>

              <div className="flex gap-[2px]">
                <div className="h-5 w-5 rounded bg-purple-500 bg-opacity-20" />
                <div className="h-5 w-5 rounded bg-purple-500 bg-opacity-30" />
                <div className="h-5 w-5 rounded bg-purple-500 bg-opacity-60" />
                <div className="h-5 w-5 rounded bg-purple-500 bg-opacity-80" />
                <div className="h-5 w-5 rounded bg-purple-500 bg-opacity-90" />
                <div className="h-5 w-5 rounded bg-purple-500" />
              </div>

              <div className="text-black">More</div>
            </div>
          </div>
        </div>

        <div className="flex min-h-[500px] w-[336px] flex-col rounded-lg bg-white">
          <div className="rounded-rl-lg flex justify-between rounded-tl-lg bg-blue-200">
            <div className="py-6 pl-8 text-[24px] font-semibold text-black-500">
              Recent
            </div>
          </div>

          <div className="relative flex flex-grow flex-col">
            <div className="absolute h-full w-full overflow-y-auto pt-[3px]">
              <div className="flex items-center justify-between px-8 py-5">
                <div className="flex w-[171px] flex-col gap-[8px]">
                  <div className="text-[14px] text-purple-500">Quiz</div>

                  <div className="text-[16px] font-semibold text-black-500">
                    Anatomy Upper Quadrant
                  </div>

                  <div className="text-[14px] text-gray-200">
                    20 questions left
                  </div>
                </div>

                <div className="flex h-[70px] w-[70px] -rotate-45 items-center justify-center rounded-full border-[3px] border-transparent border-l-purple-500 border-t-purple-500 text-[16px] font-semibold text-purple-500">
                  <div className="rotate-45">50%</div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-black-200 px-8 py-5">
                <div className="flex w-[171px] flex-col gap-[8px]">
                  <div className="text-[14px] text-green-500">Flashcards</div>

                  <div className="text-[16px] font-semibold text-black-500">
                    Chest Physiotherapy
                  </div>

                  <div className="text-[14px] text-gray-200">
                    All cards completed
                  </div>
                </div>

                <div className="flex h-[70px] w-[70px] items-center justify-center rounded-full border-[3px] border-green-500 text-[16px] font-semibold text-green-500">
                  100%
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-black-200 px-8 py-5">
                <div className="flex w-[171px] flex-col gap-[8px]">
                  <div className="text-[14px] text-purple-500">Quiz</div>

                  <div className="text-[16px] font-semibold text-black-500">
                    Anatomy Upper Quadrant
                  </div>

                  <div className="text-[14px] text-gray-200">
                    20 questions left
                  </div>
                </div>

                <div className="flex h-[70px] w-[70px] -rotate-45 items-center justify-center rounded-full border-[3px] border-transparent border-l-purple-500 border-t-purple-500 text-[16px] font-semibold text-purple-500">
                  <div className="rotate-45">50%</div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-black-200 px-8 py-5">
                <div className="flex w-[171px] flex-col gap-[8px]">
                  <div className="text-[14px] text-purple-500">Quiz</div>

                  <div className="text-[16px] font-semibold text-black-500">
                    Anatomy Upper Quadrant
                  </div>

                  <div className="text-[14px] text-gray-200">
                    20 questions left
                  </div>
                </div>

                <div className="flex h-[70px] w-[70px] -rotate-45 items-center justify-center rounded-full border-[3px] border-transparent border-l-purple-500 border-t-purple-500 text-[16px] font-semibold text-purple-500">
                  <div className="rotate-45">50%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
