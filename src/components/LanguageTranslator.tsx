import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ScrollArea } from "./ui/scroll-area";
import { Badge } from "./ui/badge";
import { Globe, Copy } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";

const translations = {
  en: {
    overview:
      "This employment contract establishes a full-time position for a Senior Software Engineer with comprehensive terms covering compensation, benefits, intellectual property rights, and termination conditions. The agreement includes a 90-day probationary period during which either party may terminate with two weeks' notice.",
    keyPoints: [
      "Position: Senior Software Engineer, Full-time (40 hours/week)",
      "Annual Salary: $145,000 paid bi-weekly, with quarterly performance reviews",
      "Benefits: Comprehensive health/dental/vision insurance, 401k with 5% employer match, 20 days PTO",
      "Non-compete: 12-month restriction within 50-mile radius",
    ],
  },
  es: {
    overview:
      "Este contrato de trabajo establece un puesto de tiempo completo para un Ingeniero de Software Senior con términos integrales que cubren compensación, beneficios, derechos de propiedad intelectual y condiciones de terminación. El acuerdo incluye un período de prueba de 90 días durante el cual cualquiera de las partes puede terminar con un aviso de dos semanas.",
    keyPoints: [
      "Puesto: Ingeniero de Software Senior, Tiempo completo (40 horas/semana)",
      "Salario Anual: $145,000 pagado quincenalmente, con revisiones de desempeño trimestrales",
      "Beneficios: Seguro médico/dental/visión integral, 401k con igualación del 5% del empleador, 20 días de vacaciones",
      "No competencia: Restricción de 12 meses dentro de un radio de 50 millas",
    ],
  },
  fr: {
    overview:
      "Ce contrat de travail établit un poste à temps plein pour un Ingénieur Logiciel Senior avec des conditions complètes couvrant la rémunération, les avantages, les droits de propriété intellectuelle et les conditions de résiliation. L'accord comprend une période d'essai de 90 jours pendant laquelle l'une ou l'autre partie peut résilier avec un préavis de deux semaines.",
    keyPoints: [
      "Poste: Ingénieur Logiciel Senior, Temps plein (40 heures/semaine)",
      "Salaire Annuel: 145 000 $ payé aux deux semaines, avec évaluations de performance trimestrielles",
      "Avantages: Assurance santé/dentaire/vision complète, 401k avec contrepartie de 5% de l'employeur, 20 jours de congés",
      "Non-concurrence: Restriction de 12 mois dans un rayon de 50 miles",
    ],
  },
  de: {
    overview:
      "Dieser Arbeitsvertrag begründet eine Vollzeitstelle als Senior Software Engineer mit umfassenden Bedingungen zu Vergütung, Sozialleistungen, geistigen Eigentumsrechten und Kündigungsbedingungen. Die Vereinbarung umfasst eine 90-tägige Probezeit, während der beide Parteien mit zweiwöchiger Kündigungsfrist kündigen können.",
    keyPoints: [
      "Position: Senior Software Engineer, Vollzeit (40 Stunden/Woche)",
      "Jahresgehalt: 145.000 $ zweiwöchentlich gezahlt, mit vierteljährlichen Leistungsbeurteilungen",
      "Sozialleistungen: Umfassende Kranken-/Zahn-/Sehversicherung, 401k mit 5% Arbeitgeberzuschuss, 20 Urlaubstage",
      "Wettbewerbsverbot: 12-monatige Beschränkung im Umkreis von 50 Meilen",
    ],
  },
  zh: {
    overview:
      "本雇佣合同为高级软件工程师设立全职职位，包含薪酬、福利、知识产权和终止条件的全面条款。协议包括90天试用期，在此期间任何一方可提前两周通知终止。",
    keyPoints: [
      "职位：高级软件工程师，全职（每周40小时）",
      "年薪：145,000美元双周支付，每季度绩效评估",
      "福利：全面的健康/牙科/视力保险，401k雇主匹配5%，20天带薪休假",
      "竞业限制：50英里半径内12个月限制",
    ],
  },
};

const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
];

export function LanguageTranslator() {
  const [targetLanguage, setTargetLanguage] = useState("es");

  const handleCopy = async (language: string) => {
    const content = translations[language as keyof typeof translations];
    const text = `${content.overview}\n\nKey Points:\n${content.keyPoints
      .map((p) => `• ${p}`)
      .join("\n")}`;
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`Translation copied to clipboard!`);
    } catch (error) {
      toast.error("Unable to copy. Please copy manually.");
    }
  };

  return (
    <Card>
      <CardHeader className="bg-gradient-to-r from-[#0B2447] to-[#19376D] text-white rounded-t-lg">
        <CardTitle className="text-xl flex items-center gap-2">
          <Globe className="h-5 w-5 text-[#A5D7E8]" />
          Multi-Language Translation
        </CardTitle>
        <p className="text-sm text-[#A5D7E8] mt-1">
          View summary in different languages
        </p>
      </CardHeader>
      <CardContent className="p-6">
        <div className="mb-4">
          <label className="text-sm text-gray-600 mb-2 block">
            Select Target Language
          </label>
          <Select value={targetLanguage} onValueChange={setTargetLanguage}>
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {languages
                .filter((l) => l.code !== "en")
                .map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {/* English Version */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <Badge
                variant="outline"
                className="border-[#19376D] text-[#19376D]"
              >
                🇬🇧 English (Original)
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleCopy("en")}
              >
                <Copy className="h-3 w-3 mr-1" />
                Copy
              </Button>
            </div>
            <ScrollArea className="h-[400px] rounded-lg border border-gray-200 p-4 bg-white">
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm text-gray-600 mb-2">Overview</h4>
                  <p className="text-sm text-gray-800 leading-relaxed">
                    {translations.en.overview}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm text-gray-600 mb-2">Key Points</h4>
                  <ul className="space-y-2">
                    {translations.en.keyPoints.map((point, index) => (
                      <li
                        key={index}
                        className="text-sm text-gray-800 flex items-start gap-2"
                      >
                        <span className="text-[#19376D] mt-1">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollArea>
          </div>

          {/* Translated Version */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <Badge
                variant="outline"
                className="border-[#A5D7E8] text-[#19376D]"
              >
                {languages.find((l) => l.code === targetLanguage)?.flag}{" "}
                {languages.find((l) => l.code === targetLanguage)?.name}
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleCopy(targetLanguage)}
              >
                <Copy className="h-3 w-3 mr-1" />
                Copy
              </Button>
            </div>
            <ScrollArea className="h-[400px] rounded-lg border border-gray-200 p-4 bg-gradient-to-br from-[#A5D7E8]/10 to-white">
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm text-gray-600 mb-2">Overview</h4>
                  <p className="text-sm text-gray-800 leading-relaxed">
                    {
                      translations[targetLanguage as keyof typeof translations]
                        .overview
                    }
                  </p>
                </div>
                <div>
                  <h4 className="text-sm text-gray-600 mb-2">Key Points</h4>
                  <ul className="space-y-2">
                    {translations[
                      targetLanguage as keyof typeof translations
                    ].keyPoints.map((point, index) => (
                      <li
                        key={index}
                        className="text-sm text-gray-800 flex items-start gap-2"
                      >
                        <span className="text-[#19376D] mt-1">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollArea>
          </div>
        </div>

        <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-xs text-gray-600">
            <span className="text-blue-600">ℹ️</span> Translations are
            AI-generated and may not be legally accurate. Always consult with a
            legal professional fluent in the target language.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
