import { useEffect, useState } from "react";
import type { ExercisePack } from "@fundamentos/content-schema";
import { auditOrder } from "@/lib/questions";
import { useApp } from "./AppShell";

export function AuditCard({
  audit,
  onPass,
}: {
  audit: ExercisePack["auditAi"];
  onPass: () => Promise<void>;
}) {
  const { t } = useApp();
  const [step, setStep] = useState<number | null>(null);
  const [kind, setKind] = useState("");
  const [reason, setReason] = useState("");
  const [result, setResult] = useState<boolean | null>(null);
  const [seed, setSeed] = useState(0);
  useEffect(() => {
    setSeed(crypto.getRandomValues(new Uint32Array(1))[0]!);
  }, []);
  const ready = step !== null && kind !== "" && reason.trim().length > 0;

  return (
    <section className="card audit" id="audit">
      <h2>{t("auditTitle")}</h2>
      <p>{audit.promptPtBR}</p>
      <form
        onChange={() => setResult(null)}
        onSubmit={(e) => {
          e.preventDefault();
          if (!ready) return;
          const ok = step === audit.faultyStepIndex && kind === audit.correctErrorType;
          setResult(ok);
          if (ok) void onPass();
        }}
      >
        <fieldset>
          <legend>1. Onde aparece o primeiro erro?</legend>
          {audit.aiSteps.map((line, i) => (
            <label className="choice" key={i}>
              <input
                type="radio"
                name="audit-step"
                required
                checked={step === i}
                onChange={() => setStep(i)}
              />
              <span>
                {i + 1}. {line}
              </span>
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend>2. Qual é o tipo de erro?</legend>
          <div className="choices">
            {auditOrder(audit.errorTypes, seed).map((option) => (
              <label className="choice" key={option}>
                <input
                  type="radio"
                  name="audit-type"
                  required
                  checked={kind === option}
                  onChange={() => setKind(option)}
                />
                {option}
              </label>
            ))}
          </div>
        </fieldset>
        <label className="question">
          3. Como você corrigiria esse passo?
          <textarea required rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
          <small>
            Compare sua justificativa com a explicação após acertar. A correção automática avalia o passo
            e o tipo de erro.
          </small>
        </label>
        <button disabled={!ready} className="btn">
          {t("auditVerify")}
        </button>
        <div role="status">
          {result !== null && (
            <p>{result ? t("auditPass") + " " + audit.explanationPtBR : t("auditFail")}</p>
          )}
        </div>
      </form>
    </section>
  );
}
