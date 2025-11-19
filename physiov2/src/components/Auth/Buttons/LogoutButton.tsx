'use client';
import { signOutAction } from "@/actions/Auth";
import { Button } from "@/components/Native/Button/Button";
import { useUserContext } from "@/components/Providers/UserProvider";
import { redirect } from "next/navigation";
import { useEffect } from "react";
import { useFormState } from "react-dom";


export function SignOutButton() {
    const userContext = useUserContext();
    const prev = {
        user: !!userContext.user,
    }
    const [state, action] = useFormState(signOutAction, prev)

    useEffect(() => {
        if (state.user === false) {
            redirect("/")
        }
    }, [state.user])
    
    return (
        <form
            action={action}
        >
            <Button type="submit" variant="purple-ghost" wide>Sign out</Button>
        </form>
    )
}