import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHeader from "@/components/shared/PageHeader";
import { classesRows } from "@/data/mockData";
import { usePageContext } from "@/lib/pageContext";
import { useState } from "react";

export default function ClassesPage() {
  const { setTitle } = usePageContext();

  useState(() => {
    setTitle("Classes");
  });

  return (
    <div>
      <PageHeader
        title="Classes"
        subtitle="Client based classes"
        note="can create class but cannot edit and delete"
        actions={
          <Button className="bg-primary text-on-primary font-mono text-label-mono hover:bg-on-primary-fixed-variant shadow-sm">
            <Plus size={16} className="mr-2" />
            Add classes
          </Button>
        }
      />

      {/* Data Table */}
      <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-outline-variant bg-surface-container">
                <th className="w-1/3 px-6 py-3 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
                  Class Name
                </th>
                <th className="w-1/3 px-6 py-3 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
                  Mate Weight
                </th>
                <th className="w-1/3 px-6 py-3 font-mono text-label-mono uppercase tracking-wider text-on-surface-variant">
                  Mango Weight
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50">
              {classesRows.map((row, i) => (
                <tr
                  key={i}
                  className="border-b border-outline-variant/30 transition-colors hover:bg-surface-container-low group"
                >
                  <td className="px-6 py-3 font-sans text-body-base text-on-surface">
                    {row.name}
                  </td>
                  <td className="border-l border-outline-variant/30 px-6 py-3 font-mono text-label-mono text-on-surface-variant group-hover:border-outline-variant/50">
                    {row.mateWeight}
                  </td>
                  <td className="border-l border-outline-variant/30 px-6 py-3 font-mono text-label-mono text-on-surface-variant group-hover:border-outline-variant/50">
                    {row.mangoWeight}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
