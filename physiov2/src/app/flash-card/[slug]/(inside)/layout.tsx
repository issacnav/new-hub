import { getDeckMetaAction } from "@/actions/Meta/deck";
import InstanceLayout from "@/components/Layout/TopLevel/InstanceLayout";
import { notFound } from "next/navigation";
import { PropsWithChildren } from "react";

export default async function Layout(props: PropsWithChildren<{ params: { slug: string } }>) {

  const deckMeta = await getDeckMetaAction(props.params.slug)
  if (!deckMeta) {
    notFound()
  }
  return (
    <InstanceLayout title={`Restarting: ${deckMeta.content.title}`} goBack>
      <div className="mx-auto flex w-full max-w-[1140px] flex-col gap-8 py-8">
        {props.children}
      </div>
    </InstanceLayout>
  );
}