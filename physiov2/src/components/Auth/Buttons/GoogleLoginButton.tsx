

import { signInGoogleAction } from "@/actions/Auth"
import { Button } from "@/components/Native/Button/Button"
import Image from "next/image"

export function SignInGoogleButton() {
    return (
        <form
            action={signInGoogleAction}
            className="w-full h-fit"
        >
            <Button type="submit" variant="grey-ghost" wide>
                <Image src="/logo/Google__G__logo.svg.png" alt="Google Logo" width={22} height={22} />
                Continue with Google
            </Button>
        </form>
    )
} 