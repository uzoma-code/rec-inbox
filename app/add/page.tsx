import { AddRecForm } from "@/components/add-rec-form";
import { PageHeader } from "@/components/page-header";

export default function AddRecPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title="Add a rec"
        description="Title, who told you, movie or show."
      />
      <AddRecForm />
    </div>
  );
}
