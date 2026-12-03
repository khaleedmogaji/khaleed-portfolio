import React from "react";
import SectionLabel from "../ui/SectionLabel";
import { toolsData } from "../../data/tools";
import { getToolIcon } from "../ui/ToolIcons";

export default function ToolsSection() {
  return (
    <section id="tools" className="py-16 md:py-24 border-b border-subtle scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16">
        <SectionLabel
          initial="M"
          category="Computer Science"
          number="05"
          title="Tools & Technologies"
        />

        <div className="max-w-2xl mb-12">
          <p className="font-display text-xl sm:text-2xl text-ink leading-relaxed">
            The modern product designer operates with precision tools. These are the instruments I rely on daily, presented with their authentic practical applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {toolsData.map((tool) => (
            <div
              key={tool.name}
              className="group border border-subtle p-6 sm:p-8 hover:border-ink transition-all duration-300 bg-paper/70 hover:bg-paper hover:shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between"
            >
              <div>
                {/* Header: Company Logo Icon + Category Tag */}
                <div className="flex items-center justify-between mb-5">
                  <div className="p-2 rounded-lg border border-subtle bg-paper group-hover:border-ink/40 transition-colors shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex items-center justify-center">
                    {getToolIcon(tool.iconKey || tool.name, "w-7 h-7 sm:w-8 sm:h-8")}
                  </div>

                  <span className="px-2.5 py-1 rounded-full border border-subtle bg-paper text-ink font-mono text-[10px] tracking-wider uppercase">
                    {tool.tag}
                  </span>
                </div>

                <div className="text-[11px] font-mono uppercase tracking-widest2 text-muted mb-2">
                  {tool.category}
                </div>

                <h3 className="font-display text-2xl font-normal text-ink tracking-tight mb-3 group-hover:translate-x-0.5 transition-transform duration-200">
                  {tool.name}
                </h3>

                <p className="text-xs sm:text-sm text-ink/75 leading-relaxed">
                  {tool.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-subtle/60 flex items-center justify-between text-[10px] uppercase tracking-widest2 text-muted">
                <span>Active Stack</span>
                <span className="text-ink font-mono font-medium group-hover:underline underline-offset-4">Verified Workflow</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
