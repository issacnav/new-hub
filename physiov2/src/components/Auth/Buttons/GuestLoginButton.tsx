'use client';

import { signInGuestAction } from "@/actions/Auth"
import { Button } from "@/components/Native/Button/Button"

export function SignInGuestButton({guestId}: {guestId?: string}) {
    return (
        <form
            action={signInGuestAction}
            className="w-full h-fit"
        >
            <input type="hidden" name="guestId" value={guestId} />
            <Button type="submit" variant="purple-ghost" wide>Continue as Guest</Button>
        </form>
    )
} 