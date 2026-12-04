import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { toast } from "sonner";
import { Show, SignIn, SignUp, SignOutButton, useAuth } from "@clerk/react";
import ClerkAuthProvider from "@/components/auth/ClerkAuthProvider";
import { ALL_DEFAULTS as DEFAULTS } from "@/site/defaults";
import { invalidateContent } from "@/site/useContent";
import { ContentForm } from "@/admin/Forms";
import { SCHEMA, TABS } from "@/admin/schema";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Panel = () => {
  const { getToken } = useAuth();
  const [state, setState] = useState("loading");
  const [tab, setTab] = useState("home");
  const [data, setData] = useState({});
  const [formKey, setFormKey] = useState(0);

  useEffect(() => {
    const run = async () => {
      const headers = { Authorization: `Bearer ${await getToken()}` };
      try { await axios.get(`${API}/admin/me`, { headers }); } catch (e) { setState(e?.response?.status === 403 ? "denied" : "error"); return; }
      const loaded = {};
      const { data: saved } = await axios.get(`${API}/content`);
      for (const [key] of TABS) {
        if (saved?.[key]) loaded[key] = { ...DEFAULTS[key], ...saved[key] };
        else {
          loaded[key] = DEFAULTS[key];
          await axios.put(`${API}/admin/content/${key}`, { data: DEFAULTS[key] }, { headers });
        }
      }
      setData(loaded);
      setState("ready");
    };
    run();
  }, [getToken]);

  const save = async (key, value) => {
    try {
      await axios.put(`${API}/admin/content/${key}`, { data: value }, { headers: { Authorization: `Bearer ${await getToken()}` } });
      setData((d) => ({ ...d, [key]: value }));
      invalidateContent();
      toast.success("Gespeichert. Die Änderung ist jetzt auf der Website sichtbar.");
    } catch {
      toast.error("Speichern fehlgeschlagen. Bitte erneut versuchen.");
    }
  };

  const importSamples = async () => {
    if (!window.confirm("Die 16 Beispiel-Reportagen zum Portfolio hinzufügen? Bestehende Inhalte bleiben erhalten, bereits übernommene Beispiele werden übersprungen.")) return;
    try {
      const headers = { Authorization: `Bearer ${await getToken()}` };
      const { data: r } = await axios.post(`${API}/admin/import-sample-stories`, {}, { headers });
      const { data: all } = await axios.get(`${API}/content`);
      setData((d) => ({ ...d, portfolio: { ...DEFAULTS.portfolio, ...all.portfolio } }));
      setFormKey((k) => k + 1);
      invalidateContent();
      toast.success(`${r.added} Reportagen übernommen, ${r.skipped} übersprungen (bereits vorhanden).`, { duration: 8000 });
    } catch (e) {
      toast.error(e?.response?.data?.detail || "Übernahme fehlgeschlagen. Bitte erneut versuchen.");
    }
  };

  if (state === "loading") return <p className="adm-note">Wird geladen …</p>;
  if (state === "denied") return <p className="adm-note" data-testid="admin-denied">Dieses Konto hat keinen Zugang zum Admin-Bereich.</p>;
  if (state === "error") return <p className="adm-note">Fehler beim Laden. Bitte Seite neu laden.</p>;
  return (
    <>
      <nav className="adm-tabs">
        {TABS.map(([k, l]) => <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)} data-testid={`admin-tab-${k}`}>{l}</button>)}
      </nav>
      {tab === "portfolio" && (
        <button type="button" className="btn btn-dark adm-import" style={{ marginBottom: "2rem" }} onClick={importSamples} data-testid="admin-import-samples-button"><span>Beispiel-Reportagen übernehmen</span></button>
      )}
      <ContentForm key={`${tab}-${formKey}`} name={tab} fields={SCHEMA[tab]} value={data[tab]} defaults={DEFAULTS[tab]} onSave={(v) => save(tab, v)} />
    </>
  );
};

export default function Admin({ mode }) {
  useEffect(() => { document.title = "Admin – poetryofmoments"; }, []);
  return (
    <ClerkAuthProvider>
      <section className="adm" data-testid="admin-page">
        <div className="adm-head">
          <h1>Admin-Bereich</h1>
          <Show when="signed-in"><SignOutButton><button className="text-btn" data-testid="admin-signout">Abmelden</button></SignOutButton></Show>
        </div>
        <Show when="signed-out"><div className="adm-signin">{mode === "signup"
          ? <SignUp routing="path" path="/admin/sign-up" signInUrl="/admin" />
          : <SignIn routing="hash" signUpUrl="/admin/sign-up" withSignUp />}
          {mode !== "signup" && <p className="adm-note">Noch kein Konto? <Link to="/admin/sign-up" data-testid="admin-signup-link">Hier registrieren</Link></p>}</div></Show>
        <Show when="signed-in"><Panel /></Show>
      </section>
    </ClerkAuthProvider>
  );
}
