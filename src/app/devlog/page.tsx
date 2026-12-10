import type { Metadata } from "next";
import { DevlogBook, type DevlogBookEntry } from "@/components/devlog-book";
import { getAllPosts, formatDate, readingTime } from "@/lib/content";

export const metadata: Metadata = {
  title: "Dev log",
  description:
    "Every wrong turn, silent failure and design decision from building Valet Overdrive.",
};

export default function DevlogIndex() {
  const posts = getAllPosts().slice().reverse();
  const entries: DevlogBookEntry[] = posts.map((post) => ({
    slug: post.slug,
    title: post.title,
    date: post.date,
    formattedDate: formatDate(post.date),
    summary: post.summary,
    tags: post.tags,
    status: post.status,
    readingMinutes: readingTime(post.body),
  }));

  return <DevlogBook entries={entries} />;
}
