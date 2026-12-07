import {
  ArrowUp,
  ArrowDown,
  Copy,
  Trash2,
  Eye,
  EyeOff,
  Plus,
  X,
  Palette,
  Sliders,
} from "lucide-react";
import type { PageBlockSection, PageBlockItem } from "@/lib/db/schema";
import { FileUploadDropzone } from "@/components/admin/file-upload-dropzone";
import forestParoHero from "@/assets/forest_paro_hero.png";

export function BlockInspector({
  section,
  totalSections,
  onUpdateSection,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onDelete,
  onClose,
}: {
  section: PageBlockSection;
  totalSections: number;
  onUpdateSection: (updated: PageBlockSection) => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onClose: () => void;
}) {
  const updateField = <K extends keyof PageBlockSection>(key: K, value: PageBlockSection[K]) => {
    onUpdateSection({
      ...section,
      [key]: value,
    });
  };

  const updateItem = (index: number, updatedFields: Partial<PageBlockItem>) => {
    const items = [...(section.items || [])];
    items[index] = { ...items[index], ...updatedFields };
    updateField("items", items);
  };

  const addItem = () => {
    const items = [...(section.items || [])];
    if (section.type === "stats") {
      items.push({
        title: "New Metric",
        value: "100%",
        description: "Description of verified impact",
        icon: "Users",
      });
    } else if (section.type === "accordion_faq") {
      items.push({
        question: "New Frequently Asked Question?",
        answer: "Detailed answer explaining the policy or procedure.",
      });
    } else {
      items.push({
        title: "New Feature / Stream",
        description: "Overview of commodity or healthcare program.",
        badge: "New",
        icon: "Pill",
      });
    }
    updateField("items", items);
  };

  const removeItem = (index: number) => {
    const items = [...(section.items || [])].filter((_, idx) => idx !== index);
    updateField("items", items);
  };

  return (
    <div className="flex flex-col h-full bg-white text-slate-900 overflow-y-auto">
      {/* Top Toolbar */}
      <div className="p-4 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-md z-10">
        <div>
          <div className="text-[11px] font-mono text-emerald-700 font-bold uppercase tracking-wider">
            Block Inspector
          </div>
          <h3 className="font-bold text-sm text-slate-900 capitalize">
            {section.type.replace("_", " ")} Block
          </h3>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => updateField("isVisible", !section.isVisible)}
            className={`p-1.5 rounded-md hover:bg-slate-100 text-xs transition-colors ${
              section.isVisible ? "text-emerald-700" : "text-slate-400"
            }`}
            title={section.isVisible ? "Hide Block" : "Show Block"}
          >
            {section.isVisible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onMoveUp}
            disabled={section.order <= 1}
            className="p-1.5 rounded-md hover:bg-slate-100 disabled:opacity-30 text-slate-600 transition-colors"
            title="Move Up"
          >
            <ArrowUp className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onMoveDown}
            disabled={section.order >= totalSections}
            className="p-1.5 rounded-md hover:bg-slate-100 disabled:opacity-30 text-slate-600 transition-colors"
            title="Move Down"
          >
            <ArrowDown className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onDuplicate}
            className="p-1.5 rounded-md hover:bg-slate-100 text-slate-600 transition-colors"
            title="Duplicate Block"
          >
            <Copy className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onDelete}
            className="p-1.5 rounded-md hover:bg-red-50 text-red-600 transition-colors"
            title="Delete Block"
          >
            <Trash2 className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-md hover:bg-slate-100 text-slate-500 transition-colors ml-1"
            title="Close Inspector"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Form Fields */}
      <div className="p-4 space-y-5 flex-1">
        {/* Title */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Heading / Title</label>
          <input
            type="text"
            value={section.title || ""}
            onChange={(e) => updateField("title", e.target.value)}
            placeholder="Block Headline"
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-emerald-600 transition-colors"
          />
        </div>

        {/* Subtitle */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Subtitle / Tagline</label>
          <input
            type="text"
            value={section.subtitle || ""}
            onChange={(e) => updateField("subtitle", e.target.value)}
            placeholder="Secondary description or attribution"
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-emerald-600 transition-colors"
          />
        </div>

        {/* Dzongkha Text */}
        {(section.type === "hero" || section.type === "royal_decree") && (
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-emerald-800">Dzongkha Title / Mandate</label>
            <input
              type="text"
              value={section.dzongkhaText || ""}
              onChange={(e) => updateField("dzongkhaText", e.target.value)}
              placeholder="e.g. མི་སེར་གཟུགས་ཁམས་བཟང་པོ་དང་..."
              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 font-serif placeholder-slate-400 focus:outline-hidden focus:border-emerald-600 transition-colors"
            />
          </div>
        )}

        {/* Badge */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">Badge / Pill Text</label>
          <input
            type="text"
            value={section.badge || ""}
            onChange={(e) => updateField("badge", e.target.value)}
            placeholder="e.g. Royal Charter Mandate"
            className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-emerald-600 transition-colors"
          />
        </div>

        {/* Background Variant */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
            <Palette className="h-3.5 w-3.5 text-emerald-700" />
            <span>Background Theme</span>
          </label>
          <div className="grid grid-cols-5 gap-2">
            {[
              { id: "dark", label: "Deep Navy", bg: "bg-slate-950 text-white" },
              { id: "emerald", label: "Emerald", bg: "bg-emerald-950 text-white" },
              { id: "gold", label: "Gold Glow", bg: "bg-amber-950 text-white" },
              { id: "warm", label: "Warm Cream", bg: "bg-amber-100 text-slate-900" },
              { id: "white", label: "Pure White", bg: "bg-white text-slate-900" },
            ].map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => updateField("bgVariant", v.id as any)}
                className={`h-8 rounded-md border text-[10px] font-bold flex items-center justify-center transition-all ${
                  v.bg
                } ${
                  section.bgVariant === v.id
                    ? "ring-2 ring-emerald-600 border-emerald-700"
                    : "border-slate-300 opacity-80 hover:opacity-100"
                }`}
                title={v.label}
              >
                {section.bgVariant === v.id && "✓"}
              </button>
            ))}
          </div>
        </div>

        {/* Content / Body Text */}
        {(section.type === "rich_text" || section.type === "royal_decree") && (
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700">Content / Decree Text</label>
            <textarea
              rows={5}
              value={section.content || ""}
              onChange={(e) => updateField("content", e.target.value)}
              placeholder="Enter comprehensive paragraph or official decree quotation..."
              className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-emerald-600 transition-colors leading-relaxed"
            />
          </div>
        )}

        {/* Hero Background Image (4K Banner) */}
        {section.type === "hero" && (
          <div className="space-y-2 pt-2 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">Hero Background Image (4K Banner)</label>
              <span className="text-[10px] text-emerald-700 font-mono">Dynamic Merge</span>
            </div>
            <FileUploadDropzone
              value={section.backgroundImage || ""}
              onChange={(url) => updateField("backgroundImage", url)}
              accept="image/*"
              category="pages"
              label="Hero Background Banner"
              description="Upload 4K hero background image or browse files. Max 50MB."
              aspectRatio="video"
              compact
            />
            <div className="grid grid-cols-2 gap-1.5 text-[10px]">
              <button
                type="button"
                onClick={() => updateField("backgroundImage", "")}
                className="py-1 px-2 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 truncate text-left"
              >
                Reset to King Portrait
              </button>
              <button
                type="button"
                onClick={() => updateField("backgroundImage", forestParoHero)}
                className="py-1 px-2 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300 truncate text-left"
              >
                Paro Highland Forest
              </button>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        {(section.type === "hero" || section.type === "cta_banner") && (
          <div className="space-y-4 pt-3 border-t border-slate-200">
            <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
              <Sliders className="h-3.5 w-3.5" />
              <span>Call to Action Buttons</span>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] text-slate-500 font-semibold">Primary Button</label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={section.primaryCtaText || ""}
                  onChange={(e) => updateField("primaryCtaText", e.target.value)}
                  placeholder="Button Label"
                  className="bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900"
                />
                <input
                  type="text"
                  value={section.primaryCtaUrl || ""}
                  onChange={(e) => updateField("primaryCtaUrl", e.target.value)}
                  placeholder="/get-involved"
                  className="bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] text-slate-500 font-semibold">Secondary Button</label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={section.secondaryCtaText || ""}
                  onChange={(e) => updateField("secondaryCtaText", e.target.value)}
                  placeholder="Button Label"
                  className="bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900"
                />
                <input
                  type="text"
                  value={section.secondaryCtaUrl || ""}
                  onChange={(e) => updateField("secondaryCtaUrl", e.target.value)}
                  placeholder="/our-impact"
                  className="bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs text-slate-900"
                />
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Items (for stats, feature cards, faqs) */}
        {(section.type === "stats" ||
          section.type === "feature_cards" ||
          section.type === "accordion_faq") && (
          <div className="space-y-3 pt-3 border-t border-slate-200">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                Block Items ({section.items?.length || 0})
              </span>
              <button
                type="button"
                onClick={addItem}
                className="inline-flex items-center gap-1 bg-emerald-700 hover:bg-emerald-800 text-white px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Item</span>
              </button>
            </div>

            <div className="space-y-3">
              {(section.items || []).map((item, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2.5 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-slate-500">
                      #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(idx)}
                      className="text-slate-400 hover:text-red-600 transition-colors p-1"
                      title="Remove Item"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {section.type === "stats" && (
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={item.value || ""}
                        onChange={(e) => updateItem(idx, { value: e.target.value })}
                        placeholder="Nu. 4.8B+"
                        className="bg-white border border-slate-300 rounded-md px-2.5 py-1.5 text-xs text-emerald-800 font-bold"
                      />
                      <input
                        type="text"
                        value={item.title || ""}
                        onChange={(e) => updateItem(idx, { title: e.target.value })}
                        placeholder="Sovereign Endowment"
                        className="bg-white border border-slate-300 rounded-md px-2.5 py-1.5 text-xs text-slate-900"
                      />
                    </div>
                  )}

                  {section.type === "accordion_faq" ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={item.question || ""}
                        onChange={(e) => updateItem(idx, { question: e.target.value })}
                        placeholder="Question text..."
                        className="w-full bg-white border border-slate-300 rounded-md px-2.5 py-1.5 text-xs text-slate-900 font-medium"
                      />
                      <textarea
                        rows={3}
                        value={item.answer || ""}
                        onChange={(e) => updateItem(idx, { answer: e.target.value })}
                        placeholder="Answer text..."
                        className="w-full bg-white border border-slate-300 rounded-md px-2.5 py-1.5 text-xs text-slate-700"
                      />
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {section.type !== "stats" && (
                        <input
                          type="text"
                          value={item.title || ""}
                          onChange={(e) => updateItem(idx, { title: e.target.value })}
                          placeholder="Card Title"
                          className="w-full bg-white border border-slate-300 rounded-md px-2.5 py-1.5 text-xs text-slate-900 font-medium"
                        />
                      )}
                      <textarea
                        rows={2}
                        value={item.description || ""}
                        onChange={(e) => updateItem(idx, { description: e.target.value })}
                        placeholder="Description text..."
                        className="w-full bg-white border border-slate-300 rounded-md px-2.5 py-1.5 text-xs text-slate-700"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
