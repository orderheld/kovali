import { site } from "@/config/site";
import { listJoin } from "@/lib/utils";
import type { FaqItem, Step } from "./types";

/**
 * Copy of the page "Zusammenarbeit" (/zusammenarbeit, since 2026-12): the forms of engagement,
 * the process from request to handover, contract and billing terms, and the questions firms
 * ask before they commission us. Before December 2026 the forms lived on /unternehmen
 * (#zusammenarbeit). No prices: the hourly rate is named in the written offer only
 * (Ferhat Demir, 14.10.2026). Personalverleih and Stellenvermittlung are excluded.
 */
export const collaboration = {
  meta: {
    title: "Zusammenarbeit – Mandatsformen, Ablauf und Abrechnung",
    description: `So arbeiten Unternehmen, Beratungen und IT-Dienstleister mit ${site.brand}: Direktmandat, Subunternehmen im Kundenmandat oder abgegrenztes Teilmandat, mit Ablauf, Vertrag und Abrechnung.`,
  },

  banner: {
    title: "Zusammenarbeit",
    lead: "Sie beauftragen uns direkt oder holen uns als Subunternehmen in Ihr Kundenmandat. Aufgaben, Team und Konditionen halten wir vor dem Start schriftlich fest.",
  },

  models: {
    kicker: "Mandatsformen",
    title: "Drei Formen der Beauftragung",
    items: [
      {
        title: "Direktmandat",
        audience: "Für Unternehmen und öffentliche Organisationen",
        text: "Sie beauftragen uns direkt für Ihr eigenes Projekt. Aufgaben und Ergebnisse halten wir in der Offerte fest.",
      },
      {
        title: "Subunternehmen im Kundenmandat",
        audience: "Für Beratungen und IT-Dienstleister",
        text: "Sie bleiben Vertragspartner Ihres Kunden. Wir arbeiten in Ihrem Auftrag im Mandat mit.",
      },
      {
        title: "Abgegrenztes Teilmandat",
        audience: "Für ein festgelegtes Ergebnis",
        text: "Sie beauftragen uns mit einem klar umrissenen Ergebnis. Das kann eine Ist-Analyse, ein Fachkonzept, eine Teststrategie oder ein Abnahmetest sein.",
      },
    ],
  },

  process: {
    kicker: "Ablauf",
    title: "Von der Anfrage bis zur Übergabe",
    steps: [
      {
        title: "Anfrage",
        text: "Sie beschreiben Aufgabe, Zeitraum, Pensum und Einsatzort, per Formular oder E-Mail. Ein Anforderungsprofil können Sie beilegen.",
      },
      {
        title: "Erstgespräch",
        text: "Wir klären Ausgangslage, Ziele und Rahmenbedingungen. Passt die Aufgabe nicht zu uns, sagen wir es Ihnen.",
      },
      {
        title: "Offerte",
        text: "Sie erhalten eine schriftliche Offerte mit Aufgaben, Ergebnissen, den Personen im Mandat und dem Stundensatz.",
      },
      {
        title: "Start",
        text: "Wir arbeiten uns in Ihre Unterlagen, Abläufe und Werkzeuge ein und stimmen die ersten Ergebnisse mit Ihnen ab.",
      },
      {
        title: "Übergabe",
        text: "Wir übergeben Unterlagen, Anforderungs- und Teststand und offene Punkte so, dass Ihr Team ohne uns weiterarbeiten kann.",
      },
    ] satisfies Step[],
  },

  terms: {
    kicker: "Rahmenbedingungen",
    title: "Vertrag, Abrechnung und Einsatz",
    items: [
      { term: "Vertrag", text: "Auftrag oder Werkvertrag. Wir erbringen die Leistungen in eigener Verantwortung." },
      { term: "Abrechnung", text: "Monatlich nach Aufwand. Den Stundensatz nennen wir in der schriftlichen Offerte." },
      { term: "Einsatzort", text: "Vor Ort, remote oder hybrid, in der ganzen Schweiz." },
      { term: "Sprachen", text: `${listJoin(site.languages)}.` },
      { term: "Nicht im Angebot", text: "Personalverleih und Stellenvermittlung." },
    ],
  },

  faqTitle: "Fragen zur Zusammenarbeit",
  faq: [
    {
      question: "Arbeiten Sie als Subunternehmen für Beratungen und IT-Dienstleister?",
      answer:
        "Ja. Sie bleiben Vertragspartner Ihres Kunden, wir arbeiten in Ihrem Auftrag im Mandat mit. Personalverleih und Stellenvermittlung bieten wir nicht an.",
    },
    {
      question: "Wer arbeitet in meinem Mandat?",
      answer:
        "Die Personen stehen mit Namen in der Offerte. Vom ersten Gespräch bis zur Übergabe haben Sie dieselbe Ansprechperson.",
    },
    {
      question: "Wie wird abgerechnet?",
      answer: "Monatlich nach Aufwand. Den Stundensatz nennen wir in der schriftlichen Offerte, auf der Website stehen keine Preise.",
    },
    {
      question: "Arbeiten Sie vor Ort oder remote?",
      answer: "Beides. Wir arbeiten vor Ort, remote oder hybrid in der ganzen Schweiz, je nach den Vorgaben Ihres Projekts.",
    },
    {
      question: "Was brauchen Sie für eine erste Einschätzung?",
      answer:
        "Aufgabe und Ausgangslage, Beginn, Laufzeit und Pensum, den Einsatzort und die Voraussetzungen wie Methoden, Tools oder Sprachen. Ein Anforderungsprofil hilft, falls es eines gibt. [Zum Kontaktformular](/kontakt)",
    },
  ] satisfies FaqItem[],
} as const;
