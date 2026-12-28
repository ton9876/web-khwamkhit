import { useLanguage, Language } from "@/contexts/LanguageContext";

const options: Array<{ value: Language; label: string }> = [
  { value: "th", label: "ไทย" },
  { value: "en", label: "English" },
  { value: "zh", label: "简体中文" },
];

export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage, t } = useLanguage();
  return (
    <label className={`inline-flex items-center gap-2 ${compact ? "text-xs" : "text-sm"}`}>
      <span className="sr-only">{t("เปลี่ยนภาษา")}</span>
      <select
        value={language}
        onChange={(event) => setLanguage(event.target.value as Language)}
        aria-label={t("เปลี่ยนภาษา")}
        className="rounded-full border border-[#243932]/15 bg-transparent px-3 py-2 font-semibold text-[#44584f] outline-none transition-colors hover:border-[#b8653d] focus:ring-2 focus:ring-[#b8653d]/20"
      >
        {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select>
    </label>
  );
}
