import React, { useState, useRef, useEffect } from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  View,
  Pressable,
  TextInput,
  Image,
  StatusBar,
  Platform,
} from "react-native";
import {
  HeartPulse,
  House,
  Files,
  ScanLine,
  Send,
  Users,
  HardDrive,
  ChevronRight,
  FlaskConical,
  Stethoscope,
  Pill,
  Camera,
  CheckCircle2,
  ArrowLeft,
  FileText,
  ShieldCheck,
  Search,
} from "lucide-react-native";
import * as Picker from "expo-image-picker";
const ink = "#102e43",
  muted = "#567080",
  green = "#00766b",
  mint = "#95f6d8",
  white = "#fff";
const row = { flexDirection: "row", alignItems: "center", gap: 11 } as const;
const box = {
  backgroundColor: white,
  borderRadius: 19,
  padding: 17,
  gap: 14,
} as const;
const people = ["Amara Niyonsaba", "Noé Niyonsaba"];
type Doc = {
  id: number;
  owner: number;
  name: string;
  fr: string;
  kind: number;
  date: string;
  kb: number;
  uri?: string;
};
const seed: Doc[] = [
  [0, "Complete blood count", "Hémogramme", 0, "2026-12-18", 385],
  [0, "Annual checkup", "Bilan annuel", 1, "2026-12-12", 786],
  [0, "Prescription", "Ordonnance", 2, "2026-11-25", 224],
  [0, "Vision exam", "Examen de la vue", 1, "2026-10-09", 712],
  [1, "Pediatric visit", "Visite pédiatrique", 1, "2026-11-04", 512],
].map(
  ([owner, name, fr, kind, date, kb], id) =>
    ({ id, owner, name, fr, kind, date, kb }) as Doc,
);
type Grant = { id: number; until: number; clinic: string };
function T({
  children,
  size = 15,
  c = ink,
  b = false,
}: {
  children: React.ReactNode;
  size?: number;
  c?: string;
  b?: boolean;
}) {
  return (
    <Text
      style={{
        fontSize: size,
        color: c,
        fontWeight: b ? "700" : "400",
        letterSpacing: size > 20 ? -0.8 : 0,
        lineHeight: Math.ceil(size * 1.32),
      }}
    >
      {children}
    </Text>
  );
}
function Btn({
  label,
  tap,
  light = false,
}: {
  label: string;
  tap: () => void;
  light?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={tap}
      style={{
        borderRadius: 14,
        padding: 15,
        alignItems: "center",
        backgroundColor: light ? "#e2f5f1" : green,
      }}
    >
      <T b c={light ? green : white}>
        {label}
      </T>
    </Pressable>
  );
}
export default function App() {
  const [fr, F] = useState(false),
    [page, P] = useState(0),
    [owner, O] = useState(0),
    [docs, D] = useState(seed),
    [id, I] = useState(0),
    [q, Q] = useState(""),
    [photo, A] = useState<{ uri?: string; kb: number }>(),
    [title, H] = useState(""),
    [error, E] = useState(false),
    [grants, G] = useState<Grant[]>([]),
    [clinic, C] = useState(0),
    [now, N] = useState(Date.now);
  const scroll = useRef<ScrollView>(null);
  useEffect(() => {
    const t = setInterval(() => N(Date.now()), 10000);
    return () => clearInterval(t);
  }, []);
  const t = (a: string, b: string) => (fr ? b : a);
  const mine = docs.filter((x) => x.owner === owner),
    doc = mine.find((x) => x.id === id) ?? mine[0],
    total = mine.reduce((n, x) => n + x.kb, 0);
  const name = (d: Doc) => (fr ? d.fr : d.name);
  const date = (d: Doc) =>
    new Date(d.date + "T12:00:00").toLocaleDateString(fr ? "fr-FR" : "en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  const labels = [
    t("Home", "Accueil"),
    t("Records", "Dossiers"),
    t("Scan", "Scanner"),
    t("Share", "Partager"),
    t("Family", "Famille"),
    t("Storage", "Stockage"),
    t("Record details", "Détails"),
    t("Review access", "Vérifier l’accès"),
  ];
  const icons = [House, Files, ScanLine, Send, Users, HardDrive];
  const clinics = ["Lac Medical", "Kira Demo"];
  function go(p: number) {
    P(p);
    Q("");
    E(false);
    A(undefined);
    H("");
    scroll.current?.scrollTo({ y: 0, animated: false });
  }
  function show(d: Doc) {
    I(d.id);
    go(6);
  }
  function item(d: Doc) {
    const Icon = [FlaskConical, Stethoscope, Pill, FileText][d.kind],
      color = ["#7552bb", "#007e74", "#b35829", "#2866ad"][d.kind];
    return (
      <Pressable
        key={d.id}
        accessibilityRole="button"
        onPress={() => show(d)}
        style={{
          ...row,
          minHeight: 73,
          paddingHorizontal: 14,
          borderBottomWidth: 1,
          borderColor: "#eff3f5",
        }}
      >
        <View
          style={{
            backgroundColor: color + "14",
            borderRadius: 13,
            padding: 11,
          }}
        >
          <Icon color={color} size={22} />
        </View>
        <View style={{ flex: 1, gap: 3 }}>
          <T b>{name(d)}</T>
          <T size={13} c={muted}>
            {date(d)}
          </T>
        </View>
        <ChevronRight color={muted} size={17} />
      </Pressable>
    );
  }
  const result = mine.filter((d) =>
    name(d).toLowerCase().includes(q.trim().toLowerCase()),
  );
  async function capture() {
    try {
      E(false);
      if (!(await Picker.requestCameraPermissionsAsync()).granted)
        throw Error();
      const r = await Picker.launchCameraAsync({ quality: 0.6 });
      if (!r.canceled) {
        const a = r.assets[0];
        A({ uri: a.uri, kb: Math.ceil((a.fileSize ?? 0) / 1024) });
      }
    } catch {
      E(true);
    }
  }
  function save() {
    const d = {
      id: Date.now(),
      owner,
      name: title.trim() || "Document",
      fr: title.trim() || "Document",
      kind: 3,
      date: new Date().toLocaleDateString("sv-SE"),
      ...photo!,
    };
    D([d, ...docs]);
    show(d);
  }
  const active = grants.filter(
    (g) => g.until > now && mine.some((d) => d.id === g.id),
  );
  const heading = (s: string, p: number) => (
    <View style={{ ...row, justifyContent: "space-between" }}>
      <T size={19} b>
        {s}
      </T>
      <Pressable onPress={() => go(p)} style={{ paddingVertical: 10 }}>
        <T c={green} size={14} b>
          {t("View all", "Voir tout")}
        </T>
      </Pressable>
    </View>
  );
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#f5f8fa",
        paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
      }}
    >
      <StatusBar barStyle="dark-content" />
      <View
        style={{ ...row, paddingHorizontal: 20, paddingVertical: 12, gap: 7 }}
      >
        <HeartPulse size={30} color={green} strokeWidth={2.5} />
        <T b size={23}>
          Vitalia
        </T>
        <View style={{ flex: 1 }} />
        <Pressable
          onPress={() => F(!fr)}
          accessibilityLabel={t("Français", "English")}
          style={{ padding: 12 }}
        >
          <T b size={14} c={green}>
            {fr ? "EN" : "FR"}
          </T>
        </Pressable>
        <Pressable
          onPress={() => go(4)}
          style={{ backgroundColor: "#d4eee9", borderRadius: 30, padding: 11 }}
        >
          <T c={green} b size={14}>
            {owner ? "NN" : "AN"}
          </T>
        </Pressable>
      </View>
      <ScrollView
        ref={scroll}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 10,
          paddingBottom: 28,
          gap: 16,
        }}
      >
        {page === 0 ? (
          <>
            <View>
              <T b size={28}>
                {t("Hello", "Bonjour")}, {people[owner].split(" ")[0]}
              </T>
              <T c={muted}>
                {t("Your health overview", "Votre santé en bref")}
              </T>
            </View>
            <Pressable
              onPress={() => go(1)}
              style={{
                backgroundColor: "#073e4b",
                borderRadius: 23,
                padding: 21,
                gap: 18,
                overflow: "hidden",
              }}
            >
              {Array.from({ length: 26 }, (_, i) => (
                <View
                  key={i}
                  style={{
                    position: "absolute",
                    width: 185 + i * 5,
                    height: 285,
                    borderRadius: 95 + i * 3,
                    borderWidth: 1,
                    borderColor: "#53efcd55",
                    right: -95 + i * 1.3,
                    top: -150 + i * 6,
                    transform: [{ rotate: "35deg" }],
                  }}
                />
              ))}
              <View style={row}>
                <HeartPulse color={mint} size={23} />
                <T b c={mint} size={12}>
                  {t("HEALTH CARD", "CARTE SANTÉ")}
                </T>
              </View>
              <View>
                <T c={white} b size={21}>
                  {people[owner]}
                </T>
                <T c="#c1e3e4" size={13}>
                  VT • 2084 731{owner + 1}
                </T>
              </View>
              <View style={row}>
                <T b c={white} size={14}>
                  {mine.length} {t("records", "documents")}
                </T>
                <T c={mint}>·</T>
                <T c={white} size={14}>
                  {owner ? "A+" : "O+"}
                </T>
                <View style={{ flex: 1 }} />
                <ChevronRight color={white} size={20} />
              </View>
            </Pressable>
            <View style={{ ...row, justifyContent: "space-between", gap: 3 }}>
              {[2, 3, 4, 5].map((p) => {
                const Icon = icons[p];
                return (
                  <Pressable
                    key={p}
                    onPress={() => go(p)}
                    style={{
                      alignItems: "center",
                      gap: 7,
                      flex: 1,
                      paddingVertical: 4,
                    }}
                  >
                    <View
                      style={{
                        backgroundColor: white,
                        borderRadius: 17,
                        padding: 15,
                      }}
                    >
                      <Icon color={green} size={24} />
                    </View>
                    <T b size={12}>
                      {labels[p]}
                    </T>
                  </Pressable>
                );
              })}
            </View>
            <View style={{ gap: 6 }}>
              {heading(t("Recent records", "Documents récents"), 1)}
              <View
                style={{
                  borderRadius: 18,
                  overflow: "hidden",
                  backgroundColor: white,
                }}
              >
                {mine.slice(0, 3).map(item)}
              </View>
            </View>
          </>
        ) : (
          <>
            <View style={row}>
              <Pressable
                onPress={() => go(page === 7 ? 3 : page === 6 ? 1 : 0)}
                style={{ paddingVertical: 10, paddingRight: 6 }}
              >
                <ArrowLeft color={ink} />
              </Pressable>
              <T b size={25}>
                {labels[page]}
              </T>
            </View>
            {page !== 4 && <T c={muted}>{people[owner]}</T>}
          </>
        )}
        {page === 1 && (
          <>
            <View style={{ ...box, ...row }}>
              <Search size={20} color={muted} />
              <TextInput
                style={{ flex: 1, fontSize: 16, color: ink }}
                placeholder={t("Search records", "Rechercher")}
                value={q}
                onChangeText={Q}
              />
            </View>
            <View style={{ ...box, padding: 0, gap: 0 }}>
              {result.map(item)}
            </View>
            {!result.length && <T>{t("No matches", "Aucun résultat")}</T>}
            <Btn
              label={t("Add a record", "Ajouter un document")}
              tap={() => go(2)}
            />
          </>
        )}
        {page === 2 && (
          <View style={box}>
            <T c={muted}>
              {t(
                "Use fictional documents only. Images stay in this session.",
                "Documents fictifs uniquement. Les images restent dans cette session.",
              )}
            </T>
            {!photo ? (
              <>
                <View
                  style={{
                    alignItems: "center",
                    padding: 40,
                    backgroundColor: "#e5f6f4",
                    borderRadius: 15,
                  }}
                >
                  <Camera size={65} color={green} />
                </View>
                <Btn
                  label={t("Capture a document", "Photographier un document")}
                  tap={capture}
                />
                <Btn
                  light
                  label={t("Use sample report", "Utiliser un exemple")}
                  tap={() => {
                    A({ kb: 245 });
                    H(t("Lab report", "Rapport de laboratoire"));
                    E(false);
                  }}
                />
                {error && (
                  <T>
                    {t(
                      "Camera unavailable. Try the sample.",
                      "Caméra indisponible. Essayez l’exemple.",
                    )}
                  </T>
                )}
              </>
            ) : (
              <>
                {photo.uri ? (
                  <Image
                    source={{ uri: photo.uri }}
                    resizeMode="contain"
                    style={{ height: 220 }}
                  />
                ) : (
                  <T>Lab A • 2048 • Hb 14 g/dL</T>
                )}
                <TextInput
                  value={title}
                  onChangeText={H}
                  maxLength={60}
                  placeholder={t("Document title", "Titre du document")}
                  style={{
                    padding: 15,
                    borderWidth: 1,
                    borderColor: "#cadadc",
                    borderRadius: 12,
                    fontSize: 16,
                  }}
                />
                <Btn tap={save} label={t("Save record", "Enregistrer")} />
                <Btn light tap={() => go(2)} label={t("Cancel", "Annuler")} />
              </>
            )}
          </View>
        )}
        {page === 6 && (
          <>
            <View style={box}>
              <T size={21} b>
                {name(doc)}
              </T>
              <T c={muted}>
                {date(doc)} · {doc.kb} {t("KB", "Ko")}
              </T>
              {doc.uri ? (
                <Image
                  source={{ uri: doc.uri }}
                  resizeMode="contain"
                  style={{ height: 280 }}
                />
              ) : (
                <T>
                  {
                    [
                      "Hb 14 g/dL   ·   WBC 6.2 × 10⁹/L",
                      owner
                        ? "112 cm   ·   19 kg"
                        : doc.id === 3
                          ? "20/20"
                          : "120/80 mmHg   ·   72 bpm",
                      t(
                        "Sample prescription • Pharmacy A",
                        "Ordonnance fictive • Pharmacie A",
                      ),
                      "Lab A • 2048 • Hb 14 g/dL",
                    ][doc.kind]
                  }
                </T>
              )}
            </View>
            <Btn
              tap={() => go(3)}
              label={t("Share this record", "Partager ce document")}
            />
            {doc.kind === 3 && (
              <Btn
                light
                tap={() => {
                  D(docs.filter((x) => x.id !== id));
                  G(grants.filter((g) => g.id !== id));
                  go(1);
                }}
                label={t("Remove from demo", "Retirer de la démo")}
              />
            )}
          </>
        )}
        {page === 3 && (
          <>
            <T c={green} b>
              {t(
                "Simulation only. Nothing is sent.",
                "Simulation uniquement. Aucun envoi.",
              )}
            </T>
            {active.map((g) => (
              <View key={g.id} style={box}>
                <T b>
                  {g.clinic} · {name(mine.find((d) => d.id === g.id)!)}
                </T>
                <T>
                  {t("Active until", "Actif jusqu’à")}{" "}
                  {new Date(g.until).toLocaleTimeString(fr ? "fr-FR" : "en-GB")}
                </T>
                <Btn
                  light
                  label={t("Revoke access", "Révoquer l’accès")}
                  tap={() => G(grants.filter((x) => x.id !== g.id))}
                />
              </View>
            ))}
            <View style={box}>
              <T b size={17}>
                {t("Choose one record", "Choisir un document")}
              </T>
              {mine.map((d) => (
                <Pressable
                  key={d.id}
                  onPress={() => I(d.id)}
                  style={{ ...row, paddingVertical: 8 }}
                >
                  <CheckCircle2
                    size={21}
                    color={doc === d ? green : "#bed0d7"}
                  />
                  <View style={{ flex: 1 }}>
                    <T b={doc === d}>{name(d)}</T>
                    <T size={12} c={muted}>
                      {date(d)}
                    </T>
                  </View>
                </Pressable>
              ))}
            </View>
            <View style={box}>
              <T b>{t("Choose a clinic", "Choisir une clinique")}</T>
              {clinics.map((x, i) => (
                <Btn key={i} light={i !== clinic} label={x} tap={() => C(i)} />
              ))}
            </View>
            <Btn label={labels[7]} tap={() => go(7)} />
          </>
        )}
        {page === 7 && (
          <View style={box}>
            <ShieldCheck color={green} size={40} />
            <T b size={19}>
              {name(doc)}
            </T>
            <T>
              {date(doc)} · {clinics[clinic]}
            </T>
            <T>
              {t(
                "Simulate read-only access for 15 minutes. This replaces any current permission for this record. Nothing will be sent.",
                "Simuler un accès en lecture seule pendant 15 minutes. Cela remplace toute autorisation pour ce document. Aucun envoi.",
              )}
            </T>
            <Btn
              label={t("Approve simulation", "Autoriser la simulation")}
              tap={() => {
                G([
                  ...grants.filter((g) => g.id !== doc.id),
                  {
                    id: doc.id,
                    until: Date.now() + 900000,
                    clinic: clinics[clinic],
                  },
                ]);
                go(3);
              }}
            />
            <Btn light label={t("Cancel", "Annuler")} tap={() => go(3)} />
          </View>
        )}
        {page === 4 && (
          <>
            <T>
              {t("Switch demo profile", "Changer de profil de démonstration")}
            </T>
            {people.map((x, i) => (
              <Pressable
                style={{ ...box, ...row }}
                key={i}
                onPress={() => {
                  O(i);
                  I(seed.find((d) => d.owner === i)!.id);
                  go(0);
                }}
              >
                <View style={{ flex: 1 }}>
                  <T b>{x}</T>
                  <T c={muted}>
                    {i
                      ? t("Child · 6 years", "Enfant · 6 ans")
                      : t("My profile", "Mon profil")}
                  </T>
                </View>
                {i === owner ? (
                  <CheckCircle2 color={green} />
                ) : (
                  <ChevronRight color={muted} />
                )}
              </Pressable>
            ))}
          </>
        )}
        {page === 5 && (
          <>
            <View style={box}>
              <HardDrive color={green} />
              <T size={24} b>
                {total} {t("KB", "Ko")}
              </T>
              <T>
                {t(
                  "Estimated session size. Sample file sizes are illustrative. Open an added document to remove it.",
                  "Taille estimée de la session. Les tailles des exemples sont fictives. Ouvrez un document ajouté pour le retirer.",
                )}
              </T>
            </View>
            <View style={{ ...box, gap: 0, padding: 0 }}>{mine.map(item)}</View>
          </>
        )}
        <View style={{ alignItems: "center" }}>
          <T size={12} c={muted}>
            {t(
              "Demo only · Resets on reload",
              "Démo · Réinitialisation au rechargement",
            )}
          </T>
        </View>
      </ScrollView>
      <View
        style={{
          ...row,
          gap: 0,
          backgroundColor: white,
          paddingVertical: 9,
          borderTopWidth: 1,
          borderColor: "#e0eaed",
        }}
      >
        {icons.slice(0, 5).map((Icon, i) => {
          const sel =
            page === i || (page === 6 && i === 1) || (page === 7 && i === 3);
          return (
            <Pressable
              accessibilityRole="button"
              key={i}
              onPress={() => go(i)}
              style={{ flex: 1, alignItems: "center", gap: 4 }}
            >
              <View
                style={{
                  backgroundColor: i === 2 ? green : "transparent",
                  borderRadius: 12,
                  paddingHorizontal: 10,
                  paddingVertical: 6,
                }}
              >
                <Icon color={i === 2 ? white : sel ? green : muted} size={22} />
              </View>
              <T b={sel} size={11} c={sel ? green : muted}>
                {labels[i]}
              </T>
            </Pressable>
          );
        })}
      </View>
    </SafeAreaView>
  );
}
