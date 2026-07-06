import { notFound } from "next/navigation";
import { LessonDetail } from "@/components/LessonDetail";
import { getLesson, lessons } from "@/data/lessons";

export function generateStaticParams() { return lessons.map((lesson) => ({ id: String(lesson.id) })); }
export async function generateMetadata({ params }: PageProps<"/lessons/[id]">) { const { id } = await params; const lesson = getLesson(Number(id)); return { title: lesson ? `${lesson.id}회차 · ${lesson.title}` : "수업을 찾을 수 없음" }; }
export default async function LessonPage({ params }: PageProps<"/lessons/[id]">) { const { id } = await params; const lesson = getLesson(Number(id)); if (!lesson) notFound(); return <LessonDetail lesson={lesson} />; }
