import { Loader } from "lucide-react";

export default function Loading() {
    return (
        <div className="w-full h-available flex flex-col items-center justify-center">
            <Loader className="animate-spin h-12 w-12" />
        </div>
    )
}