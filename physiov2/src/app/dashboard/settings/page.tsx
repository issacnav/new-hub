"use client";

import DashboardSettingInput from "@/components/dashboard/settings/Input";
import { useState } from "react";

export default function Settings() {
  const [avatar, setAvatar] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [birthday, setBirthday] = useState("");

  const deleteAccount = (e: React.ChangeEvent) => {
    e.preventDefault();
    console.log("delete account");
  };

  const Save = (e: React.ChangeEvent) => {
    e.preventDefault();
    console.log("save");
  };

  const resetPassword = (e: React.ChangeEvent) => {
    e.preventDefault();
    console.log("reset password");
  };

  return (
    <div className="flex flex-col pb-20 pl-[52px] pr-[114px] pt-[39px] ">
      <div className="rounded-rl-lg flex justify-between rounded-tl-lg bg-blue-200">
        <div className="py-6 pl-8 text-[24px] font-semibold text-black-500">
          Settings
        </div>
      </div>

      <div className="flex-col bg-white px-8 pb-[33px] pt-6">
        <div className="text-[20px] font-medium text-black-500">
          Personal Info
        </div>

        <div className="mt-[18px] h-[1px] bg-black-200" />

        <div className="flex gap-8 pt-6">
          <div className="flex w-[140px] flex-col gap-[17px]">
            <div className="text-[16px] font-medium">Profile Photo</div>

            <div className="flex h-[91px] w-[91px] items-center justify-center rounded-full bg-red-500">
              Avatar
            </div>
          </div>

          <div className="flex flex-grow flex-col">
            <div className="mb-[18px] text-[16px] font-medium">Cover Photo</div>

            <div className="flex h-[165px] flex-col items-center justify-center gap-3 rounded-lg border border-black-200">
              <div className="text-[14px font-medium]">
                Recommended Ratio : 1500 x 500
              </div>

              <button className="relative cursor-pointer rounded-md border border-purple-500 px-6 py-[6px] text-purple-500 transition-all duration-200 hover:bg-purple-500 hover:text-white">
                Upload
                <input
                  type="file"
                  className="absolute left-0 top-0 h-full w-full cursor-pointer border opacity-0"
                />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8 pt-[42px]">
          <div className="flex gap-6">
            <div className="flex-grow">
              <DashboardSettingInput
                label="First name"
                placeholder="Sarthak"
                value=""
              />
            </div>

            <div className="flex-grow">
              <DashboardSettingInput
                label="Last name"
                placeholder="Enter last name here"
              />
            </div>
          </div>

          <DashboardSettingInput label="Username" placeholder="drsaun" />

          <DashboardSettingInput
            label="Email"
            placeholder="drsaun07@gmail.com"
          />

          <DashboardSettingInput
            label="Birthday"
            type="date"
            placeholder="22 / 11 / 1993"
          />
        </div>

        <div className="flex flex-col pt-[62px]">
          <div className="text-[20px] font-medium text-black-500">
            Email Notifications
          </div>

          <div className="mt-[18px] h-[1px] bg-black-200" />

          <div className="mt-[33px] flex">
            <div className="flex flex-grow flex-col gap-2">
              <div className="text-black text-[16px] font-medium">
                Marketing Emails
              </div>
              <div className="text-[14px] font-medium text-black-400">
                Notifications about product updates, company notes, etc.
              </div>
            </div>

            <div className="flex items-center">App Switch here</div>
          </div>

          <div className="mt-[30px] flex">
            <div className="flex flex-grow flex-col gap-2">
              <div className="text-black text-[16px] font-medium">
                Reminder / General
              </div>
              <div className="text-[14px] font-medium text-black-400">
                Reminders to encourage you to keep studying
              </div>
            </div>

            <div className="flex items-center">App Switch here</div>
          </div>
        </div>

        <div className="flex flex-col">
          <div className="text-[20px] font-medium text-black-500">
            Reset your password
          </div>

          <div className="mt-[18px] h-[1px] bg-black-200" />

          <div className="mt-8 text-[14px] font-medium text-black-400">
            Forgot your password, or just want to change it? Just click below.
          </div>

          <div className="mt-5 flex">
            <button className="rounded-md border border-purple-500 px-[72px] py-[14px] text-purple-500 transition-all duration-200 hover:bg-purple-500 hover:text-white">
              Reset password
            </button>
          </div>
        </div>

        <div className="mt-[132px] flex flex-col">
          <div className="text-[20px] font-medium text-black-500">
            Delete account
          </div>

          <div className="mt-[18px] h-[1px] bg-black-200" />

          <div className="mt-8 text-[14px] font-medium text-black-400">
            We will archive your accounts for 30 days before permanently
            deleting it, and all information associated with your account.
          </div>

          <div className="mt-8 flex">
            <button className="rounded-md border border-red-500 bg-red-500 px-[72px] py-[14px] text-white transition-all duration-200 hover:shadow-lg">
              Delete account
            </button>

            <div className="mt-[18px] h-[1px] bg-black-200" />
          </div>
        </div>

        <div className="mt-6 flex flex-col">
          <div className="flex flex-row-reverse">
            <button className="rounded-md border border-purple-500 bg-purple-500 px-[72px] py-[14px] text-white transition-all duration-200 hover:shadow-lg">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
