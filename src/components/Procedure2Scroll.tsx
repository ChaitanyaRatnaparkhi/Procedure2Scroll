export default function Procedure2Scroll() {
  return (
    /* OUTER FRAME (VISIBLE WINDOW) */
    <div
      class="
        w-[834px] h-[711px]
        bg-white
        rounded-[8px]
        shadow-[0px_3px_4px_0px_#00000026]
        overflow-hidden
        flex
      "
    >
      {/* INNER SCROLL CONTAINER */}
      <div
        class="
          w-full h-full
          pt-[20px] pr-[25px] pb-[20px] pl-[25px]
          flex flex-col gap-[20px]
          overflow-y-auto
          overflow-y-auto overflow-x-hidden
          font-['Inter']
        "
      >
        {/* HEADER */}
        <div class="w-[784px] flex flex-col gap-[6px]">
          <div class="flex justify-between items-center">
            <h1 class="text-[18px] font-bold leading-[150%]">
              Procedure #2
            </h1>

            <div class="flex items-center gap-[12px]">
              <img src="/icons/edit.png" alt="Edit" class="w-[24px] h-[24px]" />
              <img src="/icons/bulb.png" alt="Info" class="w-[24px] h-[24px]" />
              <img src="/icons/bookmark.png" alt="Bookmark" class="w-[24px] h-[24px]" />
              <img src="/icons/check.png" alt="Completed" class="w-[39px] h-[24px]" />
              <img src="/icons/close.png" alt="Close" class="w-[24px] h-[24px] cursor-pointer" />
            </div>
          </div>

          <div class="flex justify-between items-center">
            <p class="text-[18px] font-medium leading-[150%] text-[#696969]">
              Material Additions & Dispositions Verification
            </p>

            <div class="w-[57px] h-[24px] rounded-[8px] bg-[#78A9FF] text-black text-[14px] font-medium flex items-center justify-center">
              Basic
            </div>
          </div>
        </div>

        {/* DESCRIPTION + ASSERTIONS */}
        <div class="w-[784px] h-[56px] flex flex-col justify-between">
          <p class="text-[14px] leading-[200%]">
            <span class="font-semibold">Description:</span>{" "}
            <span class="font-normal">
              Determine whether fixed assets are properly recorded.
            </span>
          </p>

          <div class="w-[250px] h-[28px] flex gap-[10px] items-center">
            <span class="w-[145px] text-[14px] font-semibold leading-[150%]">
              Assertions to be met:
            </span>

            <div class="h-[24px] flex gap-[5px]">
              <div class="w-[45px] h-[24px] rounded-t-[8px] bg-[#1DBF73] text-black text-[14px] font-medium flex items-center justify-center">
                C
              </div>

              <div class="w-[45px] h-[24px] rounded-t-[8px] bg-[#A78BFA] text-black text-[14px] font-medium flex items-center justify-center">
                R/O
              </div>
            </div>
          </div>
        </div>

        {/* SEPARATOR */}
        <div class="w-[784px] h-[1px] bg-[#C0C0C0]" />

        {/* PROCEDURE */}
        <div class="w-[784px] h-[184px] flex flex-col gap-[20px] pb-[10px] border-b">
          <div class="text-[14px] font-bold leading-[200%] text-[#333333]">
            Perform the following procedure:
          </div>

          <div class="w-[784px] h-[126px] flex items-start gap-[8px]">
            <div class="w-[14px] h-[14px] rounded-full bg-[#333333] flex items-center justify-center mt-[2px] shrink-0">
              <span class="text-white text-[8px] font-bold leading-none">1</span>
            </div>

            <p class="text-[14px] font-medium leading-[150%] text-[#4F4F4F]">
              Consider whether all significant additions, including
              self-constructed assets, and dispositions (sales, retirements,
              abandonments, or damages) are appropriately reflected in the
              accounting records and whether material additions are the property
              of the company based on your understanding of the company, inquiries
              of management, and work performed in other areas (such as the review
              of minutes of board of directors and audit committee meetings,
              review of significant new lease or other contracts, physical
              observation, and tests of additions and dispositions).
            </p>
          </div>
        </div>

        {/* NOTES */}
        <div class="w-[784px] h-[321px] flex flex-col gap-[15px]">
          <div class="w-[784px] h-[28px] flex gap-[16px] items-center">
            <span class="text-[14px] font-semibold">Notes</span>
            <img src="/icons/info.png" alt="Info" class="w-[24px] h-[24px]" />
          </div>

          <div class="w-[784px] min-h-[278px] h-auto flex flex-col gap-[10px]">
            <div class="flex gap-[10px]">
              {NoteCard(
                "Maria Clark",
                "4 days ago",
                "/avatars/maria.svg",
                "Everything looks good overall. Please confirm the depreciation rate used for Office Equipment is aligned with the latest policy updates. Otherwise, no further revisions needed.",
                true
              )}

              {NoteCard(
                "James Turner",
                "6 days ago",
                "/avatars/james.svg",
                "Final calculations seem in line with expectations. However, I recommend revisiting the assumptions for leasehold improvements, as some minor discrepancies were noted in the initial review. Let's ensure consistency with last year's data."
              )}
            </div>

            <div class="flex">
              {NoteCard(
                "Ruth Thomas",
                "8 days ago",
                "/avatars/ruth.svg",
                "Great progress on the depreciation calculations. Just a heads-up: Ensure all data points for the 2023 figures are correctly aligned with the most recent audit, especially the residual value rates for Motor Vehicles."
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* NOTE CARD */
function NoteCard(
  name: string,
  time: string,
  avatar: string,
  content: string,
  showBullet = false
) {
  return (
    <div class="w-[387px] h-[134px] border border-[#C0C0C0] rounded-[8px] p-[12px] flex flex-col gap-[5px] shadow-[0px_3px_4px_0px_rgba(0,0,0,0.15)]">
      <div class="flex justify-between items-center w-[363px] h-[33px]">
        <div class="flex items-center gap-[5px]">
          {showBullet && (
            <div class="w-[10px] h-[10px] bg-[#8A2BE2] rounded-full shrink-0" />
          )}

          <img src={avatar} alt={name} class="w-[33px] h-[33px]" />

          <div class="flex flex-col justify-between h-[33px]">
            <span class="text-[12px] font-semibold text-[#4F4F4F] leading-[150%]">
              {name}
            </span>
            <span class="text-[10px] font-medium text-[#A0A0A0] leading-[150%]">
              {time}
            </span>
          </div>
        </div>

        <div class="flex gap-[10px] w-[60px] h-[24px]">
          <img src="/icons/more.png" alt="More options" class="w-[24px] h-[24px]" />
          <img src="/icons/check-grey.png" alt="Approved" class="w-[24px] h-[24px]" />
        </div>
      </div>

      <p class="text-[12px] leading-[150%] text-[#4F4F4F] w-[363px]">
        {content}
      </p>
    </div>
  );
}
