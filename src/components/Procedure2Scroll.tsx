import { For } from "solid-js";
import notes from "../data/notes.json";
import NoteCard from "./NoteCard";

export default function Procedure2Scroll() {
  return (
    <div class="w-[834px] bg-white rounded-[8px] shadow-[0px_3px_4px_0px_#00000026]">
      <div class="pt-[20px] pr-[25px] pb-[20px] pl-[25px] flex flex-col gap-[20px] font-['Inter']">

        {/* HEADER */}
        <div class="w-[784px] flex justify-between">
          <div class="flex flex-col gap-[10px]">
            <h1 class="text-[18px] font-bold leading-[150%] text-[#333333]">
              Procedure #2
            </h1>

            <p class="text-[18px] font-medium leading-[150%] text-[#696969]">
              Material Additions & Dispositions Verification
            </p>
          </div>

          {/* RIGHT COLUMN — width locked to Figma (155px) */}
          <div class="w-[155px] flex flex-col items-end gap-[6px]">
            <div class="flex items-start gap-[5px]">
              <img src="/icons/edit.png" class="w-[24px] h-[24px]" />
              <img src="/icons/bulb.png" class="w-[24px] h-[24px]" />
              <img src="/icons/bookmark.png" class="w-[24px] h-[24px]" />
              <img src="/icons/check.svg" class="w-[39px] h-[24px]" />
              <img src="/icons/close.png" class="w-[24px] h-[24px]" />
            </div>

            {/* BASIC */}
            <div class="h-[24px] w-[57px] rounded-[10px] bg-[#6FA6FF] flex items-center justify-center px-[10px]">
              <span class="text-[14px] font-medium leading-[21px] text-[#333333] text-center">
                Basic
              </span>
            </div>
          </div>
        </div>

        {/* DESCRIPTION + ASSERTIONS */}
        <div class="w-[784px] flex flex-col">
          <p class="text-[14px] leading-[28px]">
            <span class="font-semibold text-[#333333]">
              Description:
            </span>{" "}
            <span class="font-normal text-[#4F4F4F]">
              Determine whether fixed assets are properly recorded.
            </span>
          </p>

          <div class="flex items-center gap-[10px] h-[28px]">
            <span class="text-[14px] font-semibold leading-[28px] text-[#333333]">
              Assertions to be met:
            </span>

            <div class="flex gap-[5px]">
              {/* C */}
              <div class="h-[24px] w-[45px] rounded-[10px] bg-[#10B981] flex items-center justify-center px-[10px]">
                <span class="text-[14px] font-medium leading-[21px] text-[#333333] text-center">
                  C
                </span>
              </div>

              {/* R/O */}
              <div class="h-[24px] w-[45px] rounded-[10px] bg-[#A78BFA] flex items-center justify-center px-[10px]">
                <span class="text-[14px] font-medium leading-[21px] text-[#333333] text-center">
                  R/O
                </span>
              </div>
            </div>
          </div>
        </div>


        {/* DIVIDER BELOW ASSERTIONS */}
        <div class="w-[784px] h-[1px] bg-[#C0C0C0]" />

        {/* PROCEDURE */}
        <div class="w-[784px] flex flex-col gap-[20px] pb-[10px]">
          <div class="text-[14px] font-bold leading-[200%] text-[#333333]">
            Perform the following procedure:
          </div>

          <div class="flex gap-[8px]">
            <div class="w-[14px] h-[14px] rounded-full bg-[#333333] flex items-center justify-center mt-[2px] shrink-0">
              <span class="text-white text-[8px] leading-none">1</span>
            </div>

            <p class="text-[14px] font-medium leading-[150%] text-[#4F4F4F]">
              Consider whether all significant additions, including
              self-constructed assets, and dispositions (sales, retirements,
              abandonments, or damages) are appropriately reflected in the
              accounting records and whether material additions are the property
              of the company based on your understanding of the company,
              inquiries of management, and work performed in other areas (such
              as the review of minutes of board of directors and audit committee
              meetings, review of significant new lease or other contracts,
              physical observation, and tests of additions and dispositions).
            </p>
          </div>
        </div>

        {/* DIVIDER */}
        <div class="w-[784px] h-[1px] bg-[#C0C0C0]" />

        {/* NOTES */}
        <div class="w-[784px] flex flex-col gap-[15px]">
          <div class="flex items-center gap-[5px]">
            <span class="text-[16px] font-bold leading-[150%] text-[#333333]">
              Notes
            </span>
            <img src="/icons/info.png" class="w-[24px] h-[24px]" />
          </div>

          <div class="flex gap-[10px] flex-wrap">
            <For each={notes}>
              {(note) => <NoteCard {...note} />}
            </For>
          </div>
        </div>


      </div>
    </div>
  );
}
