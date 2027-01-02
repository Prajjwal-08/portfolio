import { db } from "@/lib/firebase";
import { collection, getDocs, onSnapshot } from "firebase/firestore";
import { Project, projects as fallbackProjects } from "@/data/projects";
import { Skill, skills as fallbackSkills } from "@/data/skills";
import {
  TimelineItem,
  education as fallbackEducation,
  experience as fallbackExperience,
} from "@/data/experience";

export type { Project, Skill, TimelineItem };

export interface StoredSkill extends Skill {
  id?: string;
  order?: number;
  updatedAt?: string;
}

export interface StoredTimelineItem extends TimelineItem {
  id?: string;
  order?: number;
  updatedAt?: string;
}

export const PORTFOLIO_COLLECTIONS = {
  projects: "portfolio_projects",
  skills: "portfolio_skills",
  experience: "portfolio_experience",
  messages: "todos",
  users: "admin_users",
  logs: "activity_logs",
} as const;

function sortProjects(items: (Project & { order?: number; updatedAt?: string })[]): Project[] {
  return [...items].sort((a, b) => {
    if (a.order !== undefined && b.order !== undefined) return a.order - b.order;
    if (a.order !== undefined) return -1;
    if (b.order !== undefined) return 1;
    return (b.updatedAt || "").localeCompare(a.updatedAt || "");
  });
}

function sortByOrder<T extends { order?: number; updatedAt?: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    if (a.order !== undefined && b.order !== undefined) return a.order - b.order;
    if (a.order !== undefined) return -1;
    if (b.order !== undefined) return 1;
    return (b.updatedAt || "").localeCompare(a.updatedAt || "");
  });
}

export async function getProjects(): Promise<{ items: Project[]; fromCloud: boolean }> {
  try {
    const snapshot = await getDocs(collection(db, PORTFOLIO_COLLECTIONS.projects));
    if (!snapshot.empty) {
      const items = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      })) as (Project & { order?: number; updatedAt?: string })[];
      return { items: sortProjects(items), fromCloud: true };
    }
  } catch (err) {
    console.warn("Firestore projects fetch failed, using local fallback:", err);
  }
  return { items: fallbackProjects, fromCloud: false };
}

export async function getSkills(): Promise<{ items: StoredSkill[]; fromCloud: boolean }> {
  try {
    const snapshot = await getDocs(collection(db, PORTFOLIO_COLLECTIONS.skills));
    if (!snapshot.empty) {
      const items = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      })) as StoredSkill[];
      return { items: sortByOrder(items), fromCloud: true };
    }
  } catch (err) {
    console.warn("Firestore skills fetch failed, using local fallback:", err);
  }
  return {
    items: fallbackSkills.map((s, idx) => ({
      ...s,
      id: s.name.toLowerCase().replace(/[^a-z0-9]/g, "-"),
      order: idx,
    })),
    fromCloud: false,
  };
}

export async function getTimeline(): Promise<{
  experience: StoredTimelineItem[];
  education: StoredTimelineItem[];
  fromCloud: boolean;
}> {
  try {
    const snapshot = await getDocs(collection(db, PORTFOLIO_COLLECTIONS.experience));
    if (!snapshot.empty) {
      const all = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      })) as StoredTimelineItem[];
      const sorted = sortByOrder(all);
      return {
        experience: sorted.filter((item) => item.type === "experience"),
        education: sorted.filter((item) => item.type === "education"),
        fromCloud: true,
      };
    }
  } catch (err) {
    console.warn("Firestore timeline fetch failed, using local fallback:", err);
  }
  return {
    experience: fallbackExperience.map((e, idx) => ({
      ...e,
      id: `exp-${idx}`,
      order: idx,
    })),
    education: fallbackEducation.map((e, idx) => ({
      ...e,
      id: `edu-${idx}`,
      order: idx,
    })),
    fromCloud: false,
  };
}

export function subscribeProjects(
  callback: (projects: Project[], fromCloud: boolean) => void
): () => void {
  try {
    return onSnapshot(
      collection(db, PORTFOLIO_COLLECTIONS.projects),
      (snapshot) => {
        if (!snapshot.empty) {
          const items = snapshot.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          })) as (Project & { order?: number; updatedAt?: string })[];
          callback(sortProjects(items), true);
        } else {
          callback(fallbackProjects, false);
        }
      },
      (err) => {
        console.warn("Realtime projects listener error:", err);
        callback(fallbackProjects, false);
      }
    );
  } catch (err) {
    console.warn("Could not attach projects listener:", err);
    callback(fallbackProjects, false);
    return () => {};
  }
}

export function subscribeSkills(
  callback: (skills: StoredSkill[], fromCloud: boolean) => void
): () => void {
  const fallback = fallbackSkills.map((s, idx) => ({
    ...s,
    id: s.name.toLowerCase().replace(/[^a-z0-9]/g, "-"),
    order: idx,
  }));

  try {
    return onSnapshot(
      collection(db, PORTFOLIO_COLLECTIONS.skills),
      (snapshot) => {
        if (!snapshot.empty) {
          const items = snapshot.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          })) as StoredSkill[];
          callback(sortByOrder(items), true);
        } else {
          callback(fallback, false);
        }
      },
      (err) => {
        console.warn("Realtime skills listener error:", err);
        callback(fallback, false);
      }
    );
  } catch (err) {
    console.warn("Could not attach skills listener:", err);
    callback(fallback, false);
    return () => {};
  }
}

export function subscribeTimeline(
  callback: (
    data: { experience: StoredTimelineItem[]; education: StoredTimelineItem[] },
    fromCloud: boolean
  ) => void
): () => void {
  const fallback = {
    experience: fallbackExperience.map((e, idx) => ({
      ...e,
      id: `exp-${idx}`,
      order: idx,
    })),
    education: fallbackEducation.map((e, idx) => ({
      ...e,
      id: `edu-${idx}`,
      order: idx,
    })),
  };

  try {
    return onSnapshot(
      collection(db, PORTFOLIO_COLLECTIONS.experience),
      (snapshot) => {
        if (!snapshot.empty) {
          const all = snapshot.docs.map((d) => ({
            id: d.id,
            ...d.data(),
          })) as StoredTimelineItem[];
          const sorted = sortByOrder(all);
          callback(
            {
              experience: sorted.filter((item) => item.type === "experience"),
              education: sorted.filter((item) => item.type === "education"),
            },
            true
          );
        } else {
          callback(fallback, false);
        }
      },
      (err) => {
        console.warn("Realtime timeline listener error:", err);
        callback(fallback, false);
      }
    );
  } catch (err) {
    console.warn("Could not attach timeline listener:", err);
    callback(fallback, false);
    return () => {};
  }
}
