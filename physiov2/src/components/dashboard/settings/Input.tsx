interface SettingInputProps {
  label?: string;
  value?: string;
  placeholder?: string;
  type?: string;
}

export default function SettingInput({
  label = "",
  value = "",
  placeholder = "",
  type = "text",
}: SettingInputProps) {
  return (
    <div className="flex flex-col gap-[7px]">
      <div className="text-black text-[16px] font-medium">{label}</div>

      <input
        type={type}
        value={value}
        placeholder={placeholder}
        className="w-full rounded-md border border-black-200 p-[18px]"
      />
    </div>
  );
}
