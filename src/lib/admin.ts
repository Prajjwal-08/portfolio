import { db } from "@/lib/firebase";
import {
  collection,
  doc,
  getDocs,
  setDoc,
  deleteDoc,
  onSnapshot,
} from "firebase/firestore";
import {
  PORTFOLIO_COLLECTIONS,
  Project,
  Skill,
  StoredSkill,
  StoredTimelineItem,
} from "@/lib/db";
import { projects as fallbackProjects } from "@/data/projects";
import { skills as fallbackSkills } from "@/data/skills";
import {
  education as fallbackEducation,
  experience as fallbackExperience,
} from "@/data/experience";

export interface AdminUser {
  id: string;
  username: string;
  passwordHash: string;
  name: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  message: string;
  actor: string;
  timestamp: string;
  formattedDate: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

// Built-in fallback admin account (username: admin, default password: password123)
export const DEFAULT_ADMIN: AdminUser = {
  id: "default-admin",
  username: "admin",
  passwordHash: "ef92b778bafe771e89245b89ecbc08a44a4e166c06659911881f383d4473e94f",
  name: "Prajjwal Admin",
  createdAt: "2026-01-01T00:00:00.000Z",
};

// Pure JS SHA-256 fallback for non-HTTPS contexts
function sha256Sync(ascii: string): string {
  function rightRotate(value: number, amount: number) {
    return (value >>> amount) | (value << (32 - amount));
  }

  const maxWord = Math.pow(2, 32);
  let result = "";
  const words: number[] = [];
  const asciiBitLength = ascii.length * 8;

  let hash = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];

  const k = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];

  let padded = ascii + "\x80";
  while ((padded.length + 1) % 64 !== 56) padded += "\0";
  while (padded.length % 64 !== 56) padded += "\0";

  for (let i = 0; i < padded.length; i++) {
    words[i >> 2] |= padded.charCodeAt(i) << ((3 - (i % 4)) * 8);
  }
  words[words.length] = (asciiBitLength / maxWord) | 0;
  words[words.length] = asciiBitLength;

  for (let j = 0; j < words.length; ) {
    const w = words.slice(j, (j += 16));
    const oldHash = hash;
    hash = hash.slice(0, 8);

    for (let i = 0; i < 64; i++) {
      const w15 = w[i - 15] || 0;
      const w2 = w[i - 2] || 0;
      const s0 = rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3);
      const s1 = rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10);
      w[i] = i < 16 ? w[i] || 0 : ((w[i - 16] || 0) + s0 + (w[i - 7] || 0) + s1) | 0;

      const s1h = rightRotate(hash[4], 6) ^ rightRotate(hash[4], 11) ^ rightRotate(hash[4], 25);
      const ch = (hash[4] & hash[5]) ^ (~hash[4] & hash[6]);
      const temp1 = (hash[7] + s1h + ch + k[i] + w[i]) | 0;
      const s0h = rightRotate(hash[0], 2) ^ rightRotate(hash[0], 13) ^ rightRotate(hash[0], 22);
      const maj = (hash[0] & hash[1]) ^ (hash[0] & hash[2]) ^ (hash[1] & hash[2]);
      const temp2 = (s0h + maj) | 0;

      hash = [(temp1 + temp2) | 0].concat(hash);
      hash[4] = (hash[4] + temp1) | 0;
    }

    for (let i = 0; i < 8; i++) hash[i] = (hash[i] + oldHash[i]) | 0;
  }

  for (let i = 0; i < 8; i++) {
    for (let j = 3; j >= 0; j--) {
      const b = (hash[i] >> (8 * j)) & 255;
      result += (b < 16 ? "0" : "") + b.toString(16);
    }
  }
  return result;
}

export async function hashPassword(password: string): Promise<string> {
  if (typeof window !== "undefined" && window.crypto?.subtle) {
    try {
      const msgBuffer = new TextEncoder().encode(password);
      const hashBuffer = await window.crypto.subtle.digest("SHA-256", msgBuffer);
      return Array.from(new Uint8Array(hashBuffer))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    } catch {
      // Fallback below
    }
  }
  return sha256Sync(password);
}

export async function authenticateAdmin(
  username: string,
  password: string
): Promise<AdminUser | null> {
  const cleanUsername = username.toLowerCase().trim();
  const computedHash = await hashPassword(password);

  try {
    const snapshot = await getDocs(collection(db, PORTFOLIO_COLLECTIONS.users));
    for (const d of snapshot.docs) {
      const u = { id: d.id, ...d.data() } as AdminUser;
      if (u.username?.toLowerCase().trim() === cleanUsername && u.passwordHash === computedHash) {
        return u;
      }
    }
  } catch (err) {
    console.warn("Firestore admin_users read error:", err);
  }

  if (cleanUsername === DEFAULT_ADMIN.username && computedHash === DEFAULT_ADMIN.passwordHash) {
    return DEFAULT_ADMIN;
  }

  return null;
}

export async function createAdminUser(
  username: string,
  password: string,
  name: string
): Promise<boolean> {
  const cleanUsername = username.toLowerCase().trim();
  if (!cleanUsername) throw new Error("Username is required");
  if (cleanUsername === "admin") throw new Error("Username 'admin' is reserved");

  const passwordHash = await hashPassword(password);
  const id = `user-${cleanUsername}-${Date.now()}`;
  await setDoc(doc(db, PORTFOLIO_COLLECTIONS.users, id), {
    username: cleanUsername,
    passwordHash,
    name: name.trim(),
    createdAt: new Date().toISOString(),
  });
  return true;
}

export async function getAdminUsers(): Promise<Omit<AdminUser, "passwordHash">[]> {
  const users: Omit<AdminUser, "passwordHash">[] = [
    {
      id: DEFAULT_ADMIN.id,
      username: DEFAULT_ADMIN.username,
      name: DEFAULT_ADMIN.name,
      createdAt: DEFAULT_ADMIN.createdAt,
    },
  ];

  try {
    const snapshot = await getDocs(collection(db, PORTFOLIO_COLLECTIONS.users));
    snapshot.docs.forEach((d) => {
      const data = d.data();
      if (data.username !== "admin") {
        users.push({
          id: d.id,
          username: data.username,
          name: data.name,
          createdAt: data.createdAt,
        });
      }
    });
  } catch (err) {
    console.warn("Could not fetch remote admin users:", err);
  }

  return users;
}

export function subscribeAdminUsers(
  callback: (users: Omit<AdminUser, "passwordHash">[]) => void
): () => void {
  try {
    return onSnapshot(
      collection(db, PORTFOLIO_COLLECTIONS.users),
      (snapshot) => {
        const users: Omit<AdminUser, "passwordHash">[] = [
          {
            id: DEFAULT_ADMIN.id,
            username: DEFAULT_ADMIN.username,
            name: DEFAULT_ADMIN.name,
            createdAt: DEFAULT_ADMIN.createdAt,
          },
        ];
        snapshot.docs.forEach((d) => {
          const data = d.data();
          if (data.username !== "admin") {
            users.push({
              id: d.id,
              username: data.username,
              name: data.name,
              createdAt: data.createdAt,
            });
          }
        });
        callback(users);
      },
      (err) => console.warn("Admin users listener error:", err)
    );
  } catch (err) {
    console.warn("Could not attach admin users listener:", err);
    return () => {};
  }
}

export async function deleteAdminUser(id: string, actor = "Admin"): Promise<void> {
  if (id === DEFAULT_ADMIN.id) {
    throw new Error("Cannot delete primary default admin");
  }
  await deleteDoc(doc(db, PORTFOLIO_COLLECTIONS.users, id));
  await logActivity(`Deleted admin user record (${id})`, actor);
}

// --- AUDIT LOGS ---
export async function logActivity(message: string, actor = "Admin"): Promise<void> {
  try {
    const now = new Date();
    const formattedDate = now.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });

    const logId = `log-${Date.now()}`;
    await setDoc(doc(db, PORTFOLIO_COLLECTIONS.logs, logId), {
      message,
      actor,
      timestamp: now.toISOString(),
      formattedDate,
    });
  } catch (err) {
    console.warn("Failed to write activity log:", err);
  }
}

export async function getAuditLogs(): Promise<AuditLog[]> {
  try {
    const snapshot = await getDocs(collection(db, PORTFOLIO_COLLECTIONS.logs));
    const logs = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })) as AuditLog[];
    return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  } catch (err) {
    console.warn("Failed to read activity logs:", err);
    return [];
  }
}

export function subscribeAuditLogs(callback: (logs: AuditLog[]) => void): () => void {
  try {
    return onSnapshot(
      collection(db, PORTFOLIO_COLLECTIONS.logs),
      (snapshot) => {
        const logs = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        })) as AuditLog[];
        callback(
          logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
        );
      },
      (err) => console.warn("Audit logs listener error:", err)
    );
  } catch (err) {
    console.warn("Could not attach audit logs listener:", err);
    return () => {};
  }
}

// --- CONTACT MESSAGES (Firestore 'todos' collection) ---
export async function getMessages(): Promise<ContactMessage[]> {
  try {
    const snapshot = await getDocs(collection(db, PORTFOLIO_COLLECTIONS.messages));
    const msgs = snapshot.docs.map((d) => ({
      id: d.id,
      name: d.data().name || "Visitor",
      email: d.data().email || "",
      message: d.data().message || "",
      createdAt: d.data().createdAt || "",
    }));
    return msgs.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  } catch (err) {
    console.warn("Failed to read messages:", err);
    return [];
  }
}

export function subscribeMessages(callback: (messages: ContactMessage[]) => void): () => void {
  try {
    return onSnapshot(
      collection(db, PORTFOLIO_COLLECTIONS.messages),
      (snapshot) => {
        const msgs = snapshot.docs.map((d) => ({
          id: d.id,
          name: d.data().name || "Visitor",
          email: d.data().email || "",
          message: d.data().message || "",
          createdAt: d.data().createdAt || "",
        }));
        callback(msgs.sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")));
      },
      (err) => console.warn("Messages listener error:", err)
    );
  } catch (err) {
    console.warn("Could not attach messages listener:", err);
    return () => {};
  }
}

export async function deleteMessage(id: string, senderName?: string, actor = "Admin"): Promise<void> {
  await deleteDoc(doc(db, PORTFOLIO_COLLECTIONS.messages, id));
  await logActivity(`Deleted contact message from "${senderName || id}"`, actor);
}

// --- SEEDING HELPERS (Preserve local main defaults when syncing to Firestore) ---
async function ensureCollectionSeeded(target: "projects" | "skills" | "experience"): Promise<void> {
  if (target === "projects") {
    const snap = await getDocs(collection(db, PORTFOLIO_COLLECTIONS.projects));
    if (snap.empty) {
      await Promise.all(
        fallbackProjects.map((p, idx) =>
          setDoc(doc(db, PORTFOLIO_COLLECTIONS.projects, p.id), {
            ...p,
            order: idx,
            updatedAt: new Date().toISOString(),
          })
        )
      );
    }
  } else if (target === "skills") {
    const snap = await getDocs(collection(db, PORTFOLIO_COLLECTIONS.skills));
    if (snap.empty) {
      await Promise.all(
        fallbackSkills.map((s, idx) => {
          const id = s.name.toLowerCase().replace(/[^a-z0-9]/g, "-");
          return setDoc(doc(db, PORTFOLIO_COLLECTIONS.skills, id), {
            ...s,
            id,
            order: idx,
            updatedAt: new Date().toISOString(),
          });
        })
      );
    }
  } else {
    const snap = await getDocs(collection(db, PORTFOLIO_COLLECTIONS.experience));
    if (snap.empty) {
      const combined = [
        ...fallbackExperience.map((item, idx) => ({ ...item, id: `exp-${idx}`, order: idx })),
        ...fallbackEducation.map((item, idx) => ({ ...item, id: `edu-${idx}`, order: idx })),
      ];
      await Promise.all(
        combined.map((item) =>
          setDoc(doc(db, PORTFOLIO_COLLECTIONS.experience, item.id), {
            ...item,
            updatedAt: new Date().toISOString(),
          })
        )
      );
    }
  }
}

export async function syncDefaultsToCloud(
  target: "projects" | "skills" | "experience",
  actor = "Admin"
): Promise<void> {
  if (target === "projects") {
    await Promise.all(
      fallbackProjects.map((p, idx) =>
        setDoc(
          doc(db, PORTFOLIO_COLLECTIONS.projects, p.id),
          { ...p, order: idx, updatedAt: new Date().toISOString() },
          { merge: true }
        )
      )
    );
    await logActivity(`Synced ${fallbackProjects.length} default projects to Firestore`, actor);
  } else if (target === "skills") {
    await Promise.all(
      fallbackSkills.map((s, idx) => {
        const id = s.name.toLowerCase().replace(/[^a-z0-9]/g, "-");
        return setDoc(
          doc(db, PORTFOLIO_COLLECTIONS.skills, id),
          { ...s, id, order: idx, updatedAt: new Date().toISOString() },
          { merge: true }
        );
      })
    );
    await logActivity(`Synced ${fallbackSkills.length} default skills to Firestore`, actor);
  } else {
    const combined = [
      ...fallbackExperience.map((item, idx) => ({ ...item, id: `exp-${idx}`, order: idx })),
      ...fallbackEducation.map((item, idx) => ({ ...item, id: `edu-${idx}`, order: idx })),
    ];
    await Promise.all(
      combined.map((item) =>
        setDoc(
          doc(db, PORTFOLIO_COLLECTIONS.experience, item.id),
          { ...item, updatedAt: new Date().toISOString() },
          { merge: true }
        )
      )
    );
    await logActivity(`Synced ${combined.length} default timeline entries to Firestore`, actor);
  }
}

// --- CRUD OPERATIONS ---
export async function saveProject(
  project: Partial<Project> & { id?: string; order?: number },
  actor = "Admin"
): Promise<void> {
  await ensureCollectionSeeded("projects");

  const isNew = !project.id;
  const rawId =
    project.id ||
    (project.title
      ? project.title
          .toLowerCase()
          .trim()
          .replace(/[^a-z0-9]/g, "-")
          .replace(/-+/g, "-")
          .replace(/^-|-$/g, "")
      : "");
  const id = rawId || `project-${Date.now()}`;

  const cleanData: Record<string, unknown> = {
    id,
    title: project.title?.trim() || "Untitled Project",
    description: project.description?.trim() || "",
    image: project.image?.trim() || "/astrologer.jpg",
    tags: project.tags || [],
    updatedAt: new Date().toISOString(),
  };

  if (project.order !== undefined) cleanData.order = project.order;
  if (project.role?.trim()) cleanData.role = project.role.trim();
  if (project.involvement?.trim()) cleanData.involvement = project.involvement.trim();
  if (project.details?.trim()) cleanData.details = project.details.trim();
  if (project.responsibilities?.length) cleanData.responsibilities = project.responsibilities;
  if (project.highlights?.length) cleanData.highlights = project.highlights;
  if (project.link?.trim()) cleanData.link = project.link.trim();
  if (project.github?.trim()) cleanData.github = project.github.trim();

  await setDoc(doc(db, PORTFOLIO_COLLECTIONS.projects, id), cleanData, { merge: true });
  await logActivity(`${isNew ? "Added new project" : "Updated project"} "${cleanData.title}"`, actor);
}

export async function deleteProject(id: string, title?: string, actor = "Admin"): Promise<void> {
  await ensureCollectionSeeded("projects");
  await deleteDoc(doc(db, PORTFOLIO_COLLECTIONS.projects, id));
  await logActivity(`Deleted project "${title || id}"`, actor);
}

export async function saveSkill(skill: StoredSkill, actor = "Admin"): Promise<void> {
  await ensureCollectionSeeded("skills");
  const id = skill.id || skill.name.toLowerCase().replace(/[^a-z0-9]/g, "-");
  await setDoc(
    doc(db, PORTFOLIO_COLLECTIONS.skills, id),
    { ...skill, id, updatedAt: new Date().toISOString() },
    { merge: true }
  );
  await logActivity(`Saved skill "${skill.name}" (${skill.category})`, actor);
}

export async function deleteSkill(id: string, name?: string, actor = "Admin"): Promise<void> {
  await ensureCollectionSeeded("skills");
  await deleteDoc(doc(db, PORTFOLIO_COLLECTIONS.skills, id));
  await logActivity(`Deleted skill "${name || id}"`, actor);
}

export async function saveExperience(item: StoredTimelineItem, actor = "Admin"): Promise<void> {
  await ensureCollectionSeeded("experience");
  const prefix = item.type === "education" ? "edu" : "exp";
  const id = item.id || `${prefix}-${Date.now()}`;
  await setDoc(
    doc(db, PORTFOLIO_COLLECTIONS.experience, id),
    { ...item, id, updatedAt: new Date().toISOString() },
    { merge: true }
  );
  const typeLabel = item.type === "education" ? "Education item" : "Work Experience";
  await logActivity(`Saved ${typeLabel} "${item.title}" at "${item.organization}"`, actor);
}

export async function deleteExperience(id: string, title?: string, actor = "Admin"): Promise<void> {
  await ensureCollectionSeeded("experience");
  await deleteDoc(doc(db, PORTFOLIO_COLLECTIONS.experience, id));
  await logActivity(`Deleted milestone "${title || id}"`, actor);
}
