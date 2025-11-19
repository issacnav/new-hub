import { Modal } from "@/components/Layout/Modal/BaseModal/BaseModal";
import { SignInPage } from "@/components/Pages/Auth/SignInPage";

export default function SignInModal({
  searchParams: { next },
}: {
  searchParams: { next: string };
}) {
  return (
    <Modal>
      <SignInPage justForm={true} next={next} />
    </Modal>
  );
}
