import { afterEach, describe, expect, it, vi } from "vitest";
import { renderHtml, renderText } from "@/lib/contact/email";
import { contactSchema, fieldErrors, storageCopy, storedService } from "@/lib/contact/schema";

const valid = {
  requestType: "contracting",
  services: ["business-analysis", "test-management"],
  projectDescription: "Business Analysis und Testmanagement für die Ablösung einer Fachapplikation.",
  start: "1-monat",
  duration: "6-12-monate",
  workload: "80-100",
  workMode: "hybrid",
  location: "",
  requirements: "IREB CPRE, Jira, Deutsch und Französisch",
  company: "Beispiel Consulting AG",
  name: "Anna Muster",
  email: "anna.muster@example.com",
  phone: "",
  message: "",
  consent: "on",
};

describe("contact form schema", () => {
  it("requires the company", () => {
    const result = contactSchema.safeParse({ ...valid, company: "" });
    expect(result.success).toBe(false);
    if (!result.success) expect(fieldErrors(result.error).company).toBe("Bitte geben Sie den Namen Ihres Unternehmens an.");
  });

  it("accepts several services and derives the stored single value", () => {
    const result = contactSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.services).toEqual(["business-analysis", "test-management"]);
      expect(result.data.service).toBe("mehrere");
      expect(result.data.duration).toBe("6-12-monate");
      expect(result.data.workload).toBe("80-100");
      expect(result.data.location).toBeUndefined();
    }
  });

  it("accepts a single checkbox value and no selection", () => {
    const one = contactSchema.parse({ ...valid, services: "requirements-engineering" });
    expect(one.services).toEqual(["requirements-engineering"]);
    expect(one.service).toBe("requirements-engineering");
    const none = contactSchema.parse({ ...valid, services: [] });
    expect(none.service).toBe("offen");
  });

  it("rejects unknown services, durations and workloads", () => {
    const result = contactSchema.safeParse({ ...valid, services: ["personalverleih"], duration: "x", workload: "120" });
    expect(result.success).toBe(false);
    if (!result.success) expect(Object.keys(fieldErrors(result.error)).sort()).toEqual(["duration", "services", "workload"]);
  });

  it("derives the stored service value", () => {
    expect(storedService([])).toBe("offen");
    expect(storedService(["offen"])).toBe("offen");
    expect(storedService(["test-management"])).toBe("test-management");
    expect(storedService(["test-management", "offen"])).toBe("test-management");
    expect(storedService(["business-analysis", "requirements-engineering"])).toBe("mehrere");
  });
});

describe("stored copy (contact_requests, store.ts)", () => {
  it("keeps the store fields and puts the new fields at the top of the message", () => {
    const input = contactSchema.parse({ ...valid, message: "Bitte um Rückruf." });
    const stored = storageCopy(input);
    expect(stored.service).toBe("mehrere");
    expect(stored.company).toBe("Beispiel Consulting AG");
    expect(stored.projectDescription).toBe(input.projectDescription);
    expect(stored.message).toBe(
      "Leistungen: Business Analysis, Testmanagement und Test Engineering\nLaufzeit: 7 bis 12 Monate\nPensum: 80 bis 100\u00a0%\n\nVoraussetzungen:\nIREB CPRE, Jira, Deutsch und Französisch\n\nNachricht:\nBitte um Rückruf.",
    );
  });

  it("leaves the message alone when there is nothing to add", () => {
    const input = contactSchema.parse({ ...valid, services: ["requirements-engineering"], duration: "", workload: "", requirements: "", message: "Hallo" });
    expect(storageCopy(input)).toBe(input);
  });
});

describe("contact e-mail", () => {
  it("lists every selected service and the new fields", () => {
    const input = contactSchema.parse(valid);
    const text = renderText(input, "KOV-20261014-TEST");
    expect(text).toContain("Leistungen: Business Analysis, Testmanagement und Test Engineering");
    expect(text).toContain("Unternehmen: Beispiel Consulting AG");
    expect(text).toContain("Laufzeit: 7 bis 12 Monate");
    expect(text).toContain("Pensum: 80 bis 100 %");
    expect(text).toContain("Voraussetzungen:\nIREB CPRE, Jira, Deutsch und Französisch");
    const html = renderHtml(input, "KOV-20261014-TEST");
    expect(html).toContain("Business Analysis, Testmanagement und Test Engineering");
    expect(html).toContain("Voraussetzungen");
  });

  it("escapes HTML in the e-mail body", () => {
    const html = renderHtml(contactSchema.parse({ ...valid, company: "Muster & <Partner> AG" }), "KOV-20261014-TEST");
    expect(html).toContain("Muster &amp; &lt;Partner&gt; AG");
    expect(html).not.toContain("<Partner>");
  });
});

describe("test mode (CONTACT_DRY_RUN)", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  async function dryRunWith(env: Record<string, string>) {
    for (const key of ["VERCEL_ENV", "CONTACT_DRY_RUN", "RESEND_API_KEY", "CONTACT_TO_EMAIL", "CONTACT_FROM_EMAIL"]) {
      vi.stubEnv(key, env[key] ?? "");
    }
    vi.resetModules();
    const { serverEnv } = await import("@/lib/env");
    return serverEnv.dryRun;
  }

  const resend = { RESEND_API_KEY: "re_test", CONTACT_TO_EMAIL: "info@kovali.ch", CONTACT_FROM_EMAIL: "KOVALI <web@mail.kovali.ch>" };

  it("never applies on the production deployment, even when the flag was copied there", async () => {
    expect(await dryRunWith({ VERCEL_ENV: "production", CONTACT_DRY_RUN: "true", ...resend })).toBe(false);
    expect(await dryRunWith({ VERCEL_ENV: "production", CONTACT_DRY_RUN: "true" })).toBe(false);
  });

  it("applies on previews without Resend and wherever the flag is set outside production", async () => {
    expect(await dryRunWith({ VERCEL_ENV: "preview" })).toBe(true);
    expect(await dryRunWith({ VERCEL_ENV: "preview", ...resend })).toBe(false);
    expect(await dryRunWith({ VERCEL_ENV: "preview", CONTACT_DRY_RUN: "true", ...resend })).toBe(true);
    expect(await dryRunWith({ CONTACT_DRY_RUN: "true" })).toBe(true);
  });
});

describe("form switch (CONTACT_FORM_ENABLED)", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  async function activeWith(env: Record<string, string>) {
    for (const key of [
      "VERCEL_ENV",
      "CONTACT_DRY_RUN",
      "CONTACT_FORM_ENABLED",
      "CONTACT_IP_SALT",
      "RESEND_API_KEY",
      "CONTACT_TO_EMAIL",
      "CONTACT_FROM_EMAIL",
    ]) {
      vi.stubEnv(key, env[key] ?? "");
    }
    vi.resetModules();
    const { isContactFormActive } = await import("@/lib/env");
    return isContactFormActive();
  }

  const resend = {
    RESEND_API_KEY: "re_test",
    CONTACT_TO_EMAIL: "info@kovali.ch",
    CONTACT_FROM_EMAIL: "KOVALI Website <website@kovali.ch>",
    CONTACT_IP_SALT: "test-salt",
  };

  it("shows the form in production only when switched on and Resend and the salt are configured", async () => {
    expect(await activeWith({ VERCEL_ENV: "production", ...resend })).toBe(false);
    expect(await activeWith({ VERCEL_ENV: "production", CONTACT_FORM_ENABLED: "true" })).toBe(false);
    expect(await activeWith({ VERCEL_ENV: "production", CONTACT_FORM_ENABLED: "1", ...resend })).toBe(false);
    expect(await activeWith({ VERCEL_ENV: "production", CONTACT_FORM_ENABLED: "true", ...resend, CONTACT_IP_SALT: "" })).toBe(false);
    expect(await activeWith({ VERCEL_ENV: "production", CONTACT_FORM_ENABLED: "true", ...resend })).toBe(true);
  });

  it("shows the form in test mode on previews without Resend", async () => {
    expect(await activeWith({ VERCEL_ENV: "preview" })).toBe(true);
    expect(await activeWith({ VERCEL_ENV: "preview", ...resend })).toBe(false);
  });

  it("refuses submissions while the form is switched off", async () => {
    await activeWith({ VERCEL_ENV: "production", ...resend });
    const { submitContact } = await import("@/app/(site)/kontakt/actions");
    const result = await submitContact({ status: "idle" }, new FormData());
    // Only the switch gives this message; a missing token would give "nicht geprüft werden".
    expect(result).toMatchObject({ status: "error", message: expect.stringContaining("nicht verfügbar") });
  });
});
