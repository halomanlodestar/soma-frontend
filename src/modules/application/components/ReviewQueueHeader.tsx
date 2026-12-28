import { PageHeader } from "@/components/common/PageLayout";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type SomaOption = { id: string; name: string };

export function ReviewQueueHeader({
  showSelector,
  somas,
  somaId,
  onSomaChange,
}: {
  showSelector: boolean;
  somas: SomaOption[];
  somaId: string;
  onSomaChange: (somaId: string) => void;
}) {
  return (
    <PageHeader
      eyebrow="Creator review"
      title="Review with care."
      description="Consider the work, process, and fit for each Soma—not just a single signal."
      action={
        showSelector && (
          <div className="w-full min-w-0 sm:w-64">
            <Select value={somaId} onValueChange={onSomaChange}>
              <SelectTrigger className="w-full" aria-label="Choose a Soma review queue">
                <SelectValue placeholder="Choose a Soma" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {somas.map((soma) => (
                    <SelectItem key={soma.id} value={soma.id}>
                      {soma.name}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        )
      }
    />
  );
}
