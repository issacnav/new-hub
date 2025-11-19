'use client';
import { Paragraph } from "@/components/Native/Paragraph/Paragraph"
import { cn } from "@/utils/className";
import { on } from "events";
import { CheckIcon } from "lucide-react"
import { useState } from "react"

export const CheckBox = ({
    name,
    title,
    error,
    defaultChecked = true,
    onChange,
    className
}: {
    name: string,
    title: string,
    error?: string,
    defaultChecked?: boolean
    onChange?: (checked: boolean) => void;
    className?: string;
}) => {
    const [checked, setChecked] = useState(defaultChecked)

    const handleOnChange = () => {
        setChecked(prev => {
            const val = !prev
            if (onChange) {
                onChange(val)
            }
            return val
        })
        
    }

    return (
        <div className="flex flex-col">
            <label htmlFor={name} className={cn("flex gap-3 items-center cursor-pointer", className)}>
                <input type="checkbox" name={name} id={name} className="peer hidden" checked={checked} onChange={handleOnChange} />
                <div className="w-[27px] h-[27px] bg-white peer-checked:bg-purple-500 border-2 border-purple-500 flex justify-center items-center transition-all rounded-lg">
                    <CheckIcon className="text-white" />
                </div>
                <Paragraph>
                    {title}
                </Paragraph>
            </label>
            {error && (
                <Paragraph textColor="text-red-500" textSize="text-xs">
                    {error}
                </Paragraph>
            )}
        </div>
    )
}