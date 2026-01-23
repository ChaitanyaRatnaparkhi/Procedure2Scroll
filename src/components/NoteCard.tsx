type NoteCardProps = {
  name: string;
  time: string;
  avatar: string;
  content: string;
  showBullet?: boolean;
};

export default function NoteCard(props: NoteCardProps) {
  return (
    <div class="w-[387px] h-[134px] border border-[#C0C0C0] rounded-[8px] p-[12px] flex flex-col gap-[5px] shadow-[0px_3px_4px_0px_rgba(0,0,0,0.15)]">
      <div class="flex justify-between items-start w-[363px] h-[33px]">
        <div class="flex items-center gap-[5px]">
          {props.showBullet && (
            <div class="w-[10px] h-[10px] bg-[#8A2BE2] rounded-full shrink-0" />
          )}

          <img src={props.avatar} alt={props.name} class="w-[33px] h-[33px]" />

          <div class="flex flex-col justify-between h-[33px]">
            <span class="text-[12px] font-semibold text-[#4F4F4F] leading-[150%]">
              {props.name}
            </span>
            <span class="text-[10px] font-medium text-[#A0A0A0] leading-[150%]">
              {props.time}
            </span>
          </div>
        </div>

        <div class="flex gap-[10px] w-[60px] h-[24px]">
          <img src="/icons/more.png" class="w-[24px] h-[24px]" />
          <img src="/icons/check-grey.png" class="w-[24px] h-[24px]" />
        </div>
      </div>

      <p class="text-[12px] font-normal leading-[150%] text-[#4F4F4F] w-[363px]">
        {props.content}
      </p>
    </div>
  );
}
