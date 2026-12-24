import React, { useEffect, useRef, useState } from "react";
import uniqid from "uniqid";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import { assets } from "../../assets/assets";

import {
  FaGraduationCap,
  FaPlus,
  FaTrash,
  FaChevronDown,
  FaBookOpen,
  FaCirclePlay,
  FaUpload,
  FaXmark,
  FaCircleCheck,
} from "react-icons/fa6";

const AddCourse = () => {
  const quillRef = useRef(null);
  const editorRef = useRef(null);

  const [courseTitle, setCourseTitle] = useState("");
  const [coursePrice, setCoursePrice] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [image, setImage] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [currentChapterId, setCurrentChapterId] = useState(null);

  const [lectureDetails, setLectureDetails] = useState({
    lectureTitle: "",
    lectureDuration: "",
    lectureUrl: "",
    isPreviewFree: false,
  });

  // ---------- Quill init ----------
  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, {
        theme: "snow",
        placeholder: "Write your course description...",
      });
    }
  }, []);

  // ---------- Chapter handlers ----------
  const handleChapter = (action, chapterId) => {
    if (action === "add") {
      const title = window.prompt("Enter Chapter Name :");
      if (title) {
        const newChapter = {
          chapterId: uniqid(),
          chapterTitle: title,
          chapterContent: [],
          collapsed: false,
          chapterOrder:
            chapters.length > 0
              ? chapters[chapters.length - 1].chapterOrder + 1
              : 1,
        };
        setChapters([...chapters, newChapter]);
      }
    } else if (action === "remove") {
      setChapters(chapters.filter((c) => c.chapterId !== chapterId));
    } else if (action === "toggle") {
      setChapters(
        chapters.map((c) =>
          c.chapterId === chapterId ? { ...c, collapsed: !c.collapsed } : c,
        ),
      );
    }
  };

  // ---------- Lecture handlers ----------
  const openLecturePopup = (chapterId) => {
    setCurrentChapterId(chapterId);
    setLectureDetails({
      lectureTitle: "",
      lectureDuration: "",
      lectureUrl: "",
      isPreviewFree: false,
    });
    setShowPopup(true);
  };

  const handleLecture = (action, chapterId, lectureIndex) => {
    if (action === "add") {
      if (!lectureDetails.lectureTitle.trim()) return;

      setChapters(
        chapters.map((c) => {
          if (c.chapterId === chapterId) {
            return {
              ...c,
              chapterContent: [
                ...c.chapterContent,
                {
                  lectureId: uniqid(),
                  lectureTitle: lectureDetails.lectureTitle,
                  lectureDuration: lectureDetails.lectureDuration,
                  lectureUrl: lectureDetails.lectureUrl,
                  isPreviewFree: lectureDetails.isPreviewFree,
                },
              ],
            };
          }
          return c;
        }),
      );

      setShowPopup(false);
    } else if (action === "remove") {
      setChapters(
        chapters.map((c) => {
          if (c.chapterId === chapterId) {
            return {
              ...c,
              chapterContent: c.chapterContent.filter(
                (_, i) => i !== lectureIndex,
              ),
            };
          }
          return c;
        }),
      );
    }
  };

  // ---------- Submit ----------
  const handleSubmit = async (e) => {
    e.preventDefault();

    const courseData = {
      courseTitle,
      courseDescription: quillRef.current?.root.innerHTML || "",
      coursePrice: Number(coursePrice),
      discount: Number(discount),
      courseThumbnail: image,
      courseContent: chapters,
    };

    console.log("Submitting course:", courseData);
    // TODO: call your API / AppContext addCourse(courseData)
  };

  return (
    <div className="relative isolate min-h-screen space-y-8 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 py-8 pb-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600">
            <FaGraduationCap />
            <span>Educator Workspace</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Add New Course
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Fill in the details below to publish a new course on Hiru Learn.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl border border-indigo-200 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-sm sm:self-auto">
          <FaCircleCheck className="text-indigo-600" />
          <span className="text-sm font-semibold text-gray-700">
            {chapters.length} Chapters
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info */}
        <section className="rounded-2xl border border-white/80 bg-white/95 p-5 shadow-xl shadow-indigo-100/60 backdrop-blur-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <FaBookOpen />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Course Details
              </h2>
              <p className="text-xs text-gray-500">
                Add the essential information about your course.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            {/* Title */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                Course Title
              </label>
              <input
                type="text"
                value={courseTitle}
                onChange={(e) => setCourseTitle(e.target.value)}
                placeholder="e.g. React Fundamentals for Beginners"
                required
                className="w-full rounded-xl border border-gray-200 bg-slate-50/70 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            {/* Description */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                Course Description
              </label>
              <div
                ref={editorRef}
                className="min-h-[140px] overflow-hidden rounded-xl border border-gray-200 bg-slate-50/70 text-sm text-gray-900 transition-all focus-within:border-indigo-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-100 [&_.ql-toolbar]:rounded-t-xl [&_.ql-toolbar]:border-0 [&_.ql-toolbar]:border-b [&_.ql-toolbar]:border-gray-200 [&_.ql-toolbar]:bg-slate-50 [&_.ql-container]:border-0 [&_.ql-editor]:min-h-[140px]"
              />
            </div>

            {/* Price + Discount */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Course Price
                </label>
                <input
                  type="number"
                  value={coursePrice}
                  onChange={(e) => setCoursePrice(e.target.value)}
                  min={0}
                  required
                  className="w-full rounded-xl border border-gray-200 bg-slate-50/70 px-4 py-3 text-sm text-gray-900 outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Course Discount %
                </label>
                <input
                  type="number"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                  min={0}
                  max={100}
                  placeholder="0"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-slate-50/70 px-4 py-3 text-sm text-gray-900 outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
              </div>
            </div>

            {/* Thumbnail */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                Course Thumbnail
              </label>

              <label
                htmlFor="ThumbnailImage"
                className="flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-indigo-200 bg-gradient-to-r from-indigo-50/70 to-blue-50/70 p-5 transition-all hover:border-indigo-400 hover:from-indigo-100 hover:to-blue-100"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                  <FaUpload className="text-lg" />
                </div>

                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">
                    {image ? image.name : "Click to upload thumbnail"}
                  </p>
                  <p className="mt-0.5 text-xs text-gray-500">
                    PNG, JPG or WEBP — recommended 1280×720
                  </p>
                </div>

                {image && (
                  <img
                    src={URL.createObjectURL(image)}
                    alt="preview"
                    className="h-12 w-20 shrink-0 rounded-lg border border-gray-200 object-cover"
                  />
                )}

                <input
                  type="file"
                  id="ThumbnailImage"
                  onChange={(e) => setImage(e.target.files[0])}
                  accept="image/*"
                  hidden
                />
              </label>
            </div>
          </div>
        </section>

        {/* Chapters & Lectures */}
        <section className="rounded-2xl border border-white/80 bg-white/95 p-5 shadow-xl shadow-indigo-100/60 backdrop-blur-sm sm:p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-gray-900">
                Chapters & Lectures
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Organize your course content into chapters and lectures.
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <FaBookOpen />
            </div>
          </div>

          <div className="space-y-3">
            {chapters.map((chapter, chapterIndex) => (
              <div
                key={chapter.chapterId}
                className="overflow-hidden rounded-xl border border-indigo-100 bg-white shadow-sm transition-all hover:border-indigo-200 hover:shadow-md"
              >
                {/* Chapter Row */}
                <div className="flex items-center gap-3 bg-gradient-to-r from-slate-50 to-indigo-50/70 px-4 py-4">
                  <button
                    type="button"
                    onClick={() => handleChapter("toggle", chapter.chapterId)}
                    className="text-gray-500 transition-transform hover:text-indigo-600"
                    aria-label="Toggle chapter"
                  >
                    <FaChevronDown
                      className={`transition-transform duration-200 ${
                        chapter.collapsed ? "-rotate-90" : ""
                      }`}
                    />
                  </button>

                  <span className="flex-1 text-sm font-semibold text-gray-900">
                    {chapterIndex + 1}. {chapter.chapterTitle}
                  </span>

                  <span className="rounded-full border border-indigo-200 bg-white px-2.5 py-1 text-xs font-semibold text-indigo-700">
                    {chapter.chapterContent.length} Lectures
                  </span>

                  <button
                    type="button"
                    onClick={() => handleChapter("remove", chapter.chapterId)}
                    className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500"
                    aria-label="Remove chapter"
                  >
                    <FaTrash className="text-sm" />
                  </button>
                </div>

                {/* Lectures */}
                {!chapter.collapsed && (
                  <div className="divide-y divide-gray-100 border-t border-indigo-100 bg-white">
                    {chapter.chapterContent.map((lecture, lectureIndex) => (
                      <div
                        key={lecture.lectureId || lectureIndex}
                        className="flex flex-wrap items-center gap-3 px-4 py-4 text-sm transition-colors hover:bg-indigo-50/40"
                      >
                        <FaCirclePlay className="text-indigo-600" />

                        <span className="font-medium text-gray-900">
                          {lectureIndex + 1}. {lecture.lectureTitle}
                        </span>

                        <span className="text-gray-500">
                          {lecture.lectureDuration} min
                        </span>

                        <a
                          href={lecture.lectureUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-indigo-600 underline-offset-2 hover:underline"
                        >
                          Preview Link
                        </a>

                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            lecture.isPreviewFree
                              ? "border border-blue-200 bg-blue-50 text-blue-700"
                              : "border border-gray-200 bg-gray-100 text-gray-600"
                          }`}
                        >
                          {lecture.isPreviewFree ? "Free" : "Paid"}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            handleLecture(
                              "remove",
                              chapter.chapterId,
                              lectureIndex,
                            )
                          }
                          className="ml-auto rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500"
                          aria-label="Remove lecture"
                        >
                          <FaXmark />
                        </button>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() => openLecturePopup(chapter.chapterId)}
                      className="flex w-full items-center gap-2 border-t border-gray-100 px-4 py-3 text-sm font-semibold text-indigo-600 transition-colors hover:bg-indigo-50"
                    >
                      <FaPlus className="text-xs" />
                      Add Lecture
                    </button>
                  </div>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={() => handleChapter("add")}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-indigo-300 bg-gradient-to-r from-indigo-50/70 to-blue-50/70 px-4 py-4 text-sm font-semibold text-indigo-700 transition-all hover:border-indigo-500 hover:from-indigo-100 hover:to-blue-100"
            >
              <FaPlus className="text-xs" />
              Add Chapter
            </button>
          </div>
        </section>

        {/* Submit */}
        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all duration-300 hover:-translate-y-0.5 hover:from-indigo-700 hover:to-blue-700 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-indigo-200 sm:w-auto"
        >
          Publish Course
        </button>
      </form>

      {/* Add Lecture Popup */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-white/80 bg-white p-6 shadow-2xl shadow-indigo-950/20">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Add Lecture</h2>
                <p className="mt-1 text-xs text-gray-500">
                  Add a new lesson to your chapter.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowPopup(false)}
                className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500"
                aria-label="Close"
              >
                <FaXmark className="text-lg" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Lecture Title
                </label>
                <input
                  type="text"
                  value={lectureDetails.lectureTitle}
                  onChange={(e) =>
                    setLectureDetails({
                      ...lectureDetails,
                      lectureTitle: e.target.value,
                    })
                  }
                  placeholder="e.g. Introduction to Hooks"
                  className="w-full rounded-xl border border-gray-200 bg-slate-50/70 px-4 py-3 text-sm text-gray-900 outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Duration (minutes)
                </label>
                <input
                  type="number"
                  value={lectureDetails.lectureDuration}
                  onChange={(e) =>
                    setLectureDetails({
                      ...lectureDetails,
                      lectureDuration: e.target.value,
                    })
                  }
                  min={0}
                  placeholder="10"
                  className="w-full rounded-xl border border-gray-200 bg-slate-50/70 px-4 py-3 text-sm text-gray-900 outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Lecture URL
                </label>
                <input
                  type="url"
                  value={lectureDetails.lectureUrl}
                  onChange={(e) =>
                    setLectureDetails({
                      ...lectureDetails,
                      lectureUrl: e.target.value,
                    })
                  }
                  placeholder="https://..."
                  className="w-full rounded-xl border border-gray-200 bg-slate-50/70 px-4 py-3 text-sm text-gray-900 outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2 rounded-xl bg-indigo-50/70 p-3 text-sm font-medium text-gray-700">
                <input
                  type="checkbox"
                  checked={lectureDetails.isPreviewFree}
                  onChange={(e) =>
                    setLectureDetails({
                      ...lectureDetails,
                      isPreviewFree: e.target.checked,
                    })
                  }
                  className="h-4 w-4 accent-indigo-600"
                />
                Mark as free preview
              </label>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => handleLecture("add", currentChapterId, null)}
                className="flex-1 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 py-3 text-sm font-bold text-white shadow-md shadow-indigo-200 transition-all hover:from-indigo-700 hover:to-blue-700"
              >
                Add Lecture
              </button>

              <button
                type="button"
                onClick={() => setShowPopup(false)}
                className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-600 transition-colors hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddCourse;
