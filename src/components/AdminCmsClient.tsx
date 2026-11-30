"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Plus, Search, Users, BookOpen } from "lucide-react";

interface CourseOption {
  id: string;
  titleEn: string;
  levelNumber: number;
}

interface LessonRow {
  id: string;
  slug: string;
  isPublished: boolean;
  titleEn: string;
  titleBn: string;
  levelNumber: number;
  courseId: string;
  xpReward: number;
}

interface UserRow {
  id: string;
  name: string;
  email: string;
  role: string;
  xp: number;
  currentLevel: number;
  createdAt: string;
}

export function AdminCmsClient({
  courses,
  lessons,
  users,
}: {
  courses: CourseOption[];
  lessons: LessonRow[];
  users: UserRow[];
}) {
  const router = useRouter();

  // Create Lesson Form State
  const [showCreate, setShowCreate] = useState(false);
  const [courseId, setCourseId] = useState(courses[0]?.id || "");
  const [titleBn, setTitleBn] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [explanationBn, setExplanationBn] = useState("");
  const [explanationEn, setExplanationEn] = useState("");
  const [msg, setMsg] = useState("");

  // Lessons Search, Filter, Pagination
  const [lessonSearch, setLessonSearch] = useState("");
  const [lessonLevelFilter, setLessonLevelFilter] = useState("all");
  const [lessonStatusFilter, setLessonStatusFilter] = useState("all");
  const [lessonPage, setLessonPage] = useState(1);
  const [lessonPerPage, setLessonPerPage] = useState(5);

  // Users Search, Filter, Pagination
  const [userSearch, setUserSearch] = useState("");
  const [userRoleFilter, setUserRoleFilter] = useState("all");
  const [userPage, setUserPage] = useState(1);
  const [userPerPage, setUserPerPage] = useState(5);

  const filteredLessons = useMemo(() => {
    return lessons.filter((l) => {
      const q = lessonSearch.trim().toLowerCase();
      const matchSearch =
        !q ||
        l.titleEn.toLowerCase().includes(q) ||
        l.titleBn.toLowerCase().includes(q) ||
        l.slug.toLowerCase().includes(q);
      const matchLevel = lessonLevelFilter === "all" || String(l.levelNumber) === lessonLevelFilter;
      const matchStatus =
        lessonStatusFilter === "all" ||
        (lessonStatusFilter === "published" && l.isPublished) ||
        (lessonStatusFilter === "draft" && !l.isPublished);
      return matchSearch && matchLevel && matchStatus;
    });
  }, [lessons, lessonSearch, lessonLevelFilter, lessonStatusFilter]);

  const lessonTotalPages = Math.max(1, Math.ceil(filteredLessons.length / lessonPerPage));
  const pagedLessons = filteredLessons.slice((lessonPage - 1) * lessonPerPage, lessonPage * lessonPerPage);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const q = userSearch.trim().toLowerCase();
      const matchSearch = !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
      const matchRole = userRoleFilter === "all" || u.role === userRoleFilter;
      return matchSearch && matchRole;
    });
  }, [users, userSearch, userRoleFilter]);

  const userTotalPages = Math.max(1, Math.ceil(filteredUsers.length / userPerPage));
  const pagedUsers = filteredUsers.slice((userPage - 1) * userPerPage, userPage * userPerPage);

  const createLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("");
    const res = await fetch("/api/admin/lessons", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseId, titleBn, titleEn, explanationBn, explanationEn }),
    });
    if (res.ok) {
      setTitleBn("");
      setTitleEn("");
      setExplanationBn("");
      setExplanationEn("");
      setMsg("Lesson created and published!");
      setShowCreate(false);
      router.refresh();
    } else {
      const d = await res.json();
      setMsg(d.error || "Failed");
    }
  };

  const togglePublish = async (lessonId: string, current: boolean) => {
    await fetch("/api/admin/lessons", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId, isPublished: !current }),
    });
    router.refresh();
  };

  return (
    <div className="space-y-8">
      {/* Manage Lessons Section */}
      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-blue-600" />
            <h2 className="text-base font-bold text-slate-900">
              Manage Lessons ({filteredLessons.length})
            </h2>
          </div>
          <button
            onClick={() => setShowCreate(!showCreate)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-700 transition"
          >
            <Plus className="h-4 w-4" />
            {showCreate ? "Close Form" : "Add New Lesson"}
          </button>
        </div>

        {msg && (
          <div className="mx-5 mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
            {msg}
          </div>
        )}

        {showCreate && (
          <form onSubmit={createLesson} className="border-b border-slate-200 bg-slate-50 p-5 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              >
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    Level {c.levelNumber}: {c.titleEn}
                  </option>
                ))}
              </select>
              <input
                type="text"
                required
                value={titleBn}
                onChange={(e) => setTitleBn(e.target.value)}
                placeholder="Bangla Title"
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              />
              <input
                type="text"
                required
                value={titleEn}
                onChange={(e) => setTitleEn(e.target.value)}
                placeholder="English Title"
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <textarea
                rows={2}
                value={explanationBn}
                onChange={(e) => setExplanationBn(e.target.value)}
                placeholder="Bangla Explanation"
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              />
              <textarea
                rows={2}
                value={explanationEn}
                onChange={(e) => setExplanationEn(e.target.value)}
                placeholder="English Explanation"
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              />
            </div>
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white hover:bg-blue-700">
              Save &amp; Publish Lesson
            </button>
          </form>
        )}

        {/* Filter & Search Bar */}
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 bg-slate-50/70 px-5 py-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={lessonSearch}
              onChange={(e) => {
                setLessonSearch(e.target.value);
                setLessonPage(1);
              }}
              placeholder="Search lessons by title or slug..."
              className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-1.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <select
            value={lessonLevelFilter}
            onChange={(e) => {
              setLessonLevelFilter(e.target.value);
              setLessonPage(1);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700"
          >
            <option value="all">All Levels</option>
            {courses.map((c) => (
              <option key={c.id} value={String(c.levelNumber)}>
                Level {c.levelNumber}
              </option>
            ))}
          </select>
          <select
            value={lessonStatusFilter}
            onChange={(e) => {
              setLessonStatusFilter(e.target.value);
              setLessonPage(1);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700"
          >
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
          <select
            value={lessonPerPage}
            onChange={(e) => {
              setLessonPerPage(Number(e.target.value));
              setLessonPage(1);
            }}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-700"
          >
            <option value={5}>5 / page</option>
            <option value={10}>10 / page</option>
            <option value={25}>25 / page</option>
          </select>
        </div>

        {/* Lessons Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3 font-semibold">Level</th>
                <th className="px-5 py-3 font-semibold">Lesson Title</th>
                <th className="px-5 py-3 font-semibold hidden md:table-cell">XP</th>
                <th className="px-5 py-3 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {pagedLessons.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-8 text-center text-slate-400">
                    No matching lessons found.
                  </td>
                </tr>
              ) : (
                pagedLessons.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-mono font-semibold text-blue-600 whitespace-nowrap">
                      Lv.{String(l.levelNumber).padStart(2, "0")}
                    </td>
                    <td className="px-5 py-3">
                      <div className="font-semibold text-slate-900">{l.titleEn}</div>
                      <div className="text-[11px] text-slate-500">{l.titleBn}</div>
                    </td>
                    <td className="px-5 py-3 font-mono text-amber-600 hidden md:table-cell">+{l.xpReward} XP</td>
                    <td className="px-5 py-3 text-right">
                      <button
                        onClick={() => togglePublish(l.id, l.isPublished)}
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                          l.isPublished
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                            : "bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200"
                        }`}
                      >
                        {l.isPublished ? "Published" : "Draft"}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Lessons Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3 text-xs text-slate-600">
          <span>
            Showing {filteredLessons.length === 0 ? 0 : (lessonPage - 1) * lessonPerPage + 1}–
            {Math.min(lessonPage * lessonPerPage, filteredLessons.length)} of {filteredLessons.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              disabled={lessonPage <= 1}
              onClick={() => setLessonPage((p) => p - 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 disabled:opacity-40 hover:bg-slate-100"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Prev
            </button>
            <span className="px-2 font-medium">
              Page {lessonPage} / {lessonTotalPages}
            </span>
            <button
              disabled={lessonPage >= lessonTotalPages}
              onClick={() => setLessonPage((p) => p + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 disabled:opacity-40 hover:bg-slate-100"
            >
              Next <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Users / Students Section */}
      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            <h2 className="text-base font-bold text-slate-900">
              Students &amp; Users ({filteredUsers.length})
            </h2>
          </div>
        </div>

        {/* Users Search & Role Filter */}
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 bg-slate-50/70 px-5 py-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={userSearch}
              onChange={(e) => {
                setUserSearch(e.target.value);
                setUserPage(1);
              }}
              placeholder="Search users by name or email..."
              className="w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 py-1.5 text-xs text-slate-900 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <select
            value={userRoleFilter}
            onChange={(e) => {
              setUserRoleFilter(e.target.value);
              setUserPage(1);
            }}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs text-slate-700"
          >
            <option value="all">All Roles</option>
            <option value="STUDENT">Student</option>
            <option value="INSTRUCTOR">Instructor</option>
            <option value="ADMIN">Admin</option>
          </select>
          <select
            value={userPerPage}
            onChange={(e) => {
              setUserPerPage(Number(e.target.value));
              setUserPage(1);
            }}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs text-slate-700"
          >
            <option value={5}>5 / page</option>
            <option value={10}>10 / page</option>
            <option value={25}>25 / page</option>
          </select>
        </div>

        {/* Users Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3 font-semibold">Name</th>
                <th className="px-5 py-3 font-semibold">Email</th>
                <th className="px-5 py-3 font-semibold">Role</th>
                <th className="px-5 py-3 font-semibold">Level</th>
                <th className="px-5 py-3 font-semibold text-right">XP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {pagedUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-slate-400">
                    No matching users found.
                  </td>
                </tr>
              ) : (
                pagedUsers.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="px-5 py-3 font-semibold text-slate-900 whitespace-nowrap">{s.name}</td>
                    <td className="px-5 py-3 font-mono text-slate-600">{s.email}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          s.role === "ADMIN"
                            ? "bg-purple-50 text-purple-700 border border-purple-200"
                            : s.role === "INSTRUCTOR"
                            ? "bg-blue-50 text-blue-700 border border-blue-200"
                            : "bg-slate-100 text-slate-700 border border-slate-200"
                        }`}
                      >
                        {s.role}
                      </span>
                    </td>
                    <td className="px-5 py-3 font-mono text-slate-700">Lv.{s.currentLevel}</td>
                    <td className="px-5 py-3 text-right font-mono font-bold text-amber-600">{s.xp}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Users Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-5 py-3 text-xs text-slate-600">
          <span>
            Showing {filteredUsers.length === 0 ? 0 : (userPage - 1) * userPerPage + 1}–
            {Math.min(userPage * userPerPage, filteredUsers.length)} of {filteredUsers.length}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              disabled={userPage <= 1}
              onClick={() => setUserPage((p) => p - 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 disabled:opacity-40 hover:bg-slate-100"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Prev
            </button>
            <span className="px-2 font-medium">
              Page {userPage} / {userTotalPages}
            </span>
            <button
              disabled={userPage >= userTotalPages}
              onClick={() => setUserPage((p) => p + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1 disabled:opacity-40 hover:bg-slate-100"
            >
              Next <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
