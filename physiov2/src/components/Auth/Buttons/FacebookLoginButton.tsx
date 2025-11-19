
import { signInFacebookAction } from "@/actions/Auth"
import { Button } from "@/components/Native/Button/Button"
import Image from "next/image"

export function SignInFacebookButton() {
    return (
        <form
            action={signInFacebookAction}
            className="w-full h-fit"
        >
            <Button type="submit" variant="grey-ghost" wide>
                <Image src="/logo/Facebook_Logo_Primary.png" alt="Facebook Logo" width={22} height={22} />
                Continue with Facebook
            </Button>
        </form>
    )
} 