"use client";

import { PageHeader } from "@/components/page-header";
import { PossibleFavesList } from "@/components/possible-faves-list";

export default function PossibleNewFavesPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title="Possible New Faves"
        description="AI picks similar to your 5★ titles. Add one if you want it."
      />
      <PossibleFavesList />
    </div>
  );
}
