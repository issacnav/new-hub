import { Modal } from "@/components/Layout/Modal/BaseModal/BaseModal";
import { SignUpPage } from "@/components/Pages/Auth/SignUpPage";

export default function SignUpModal({
  searchParams: { next },
}: {
  searchParams: { next: string };
}) {
  return (
    <Modal>
      <SignUpPage justForm={true} next={next} />
    </Modal>
  );
}
