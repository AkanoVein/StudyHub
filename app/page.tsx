 "use client";

import { useMemo, useState } from "react";
import { Search, BookOpen, Clock3, Star, ArrowRight, GraduationCap, Code2, Palette, BriefcaseBusiness, ChartNoAxesCombined, Menu, X, SlidersHorizontal, PlayCircle, CheckCircle2 } from "lucide-react";

type Course = {
  id: number; title: string; category: string; level: string; duration: string;
  rating: string; lessons: number; instructor: string; description: string; color: string; icon: string;
};

const courses: Course[] = [
  { id: 1, title: "Web Design Fundamentals", category: "Design", level: "Beginner", duration: "4 weeks", rating: "4.9", lessons: 18, instructor: "Emma Wilson", description: "Learn layout, typography, color, and the basics of creating beautiful websites.", color: "lavender", icon: "palette" },
  { id: 2, title: "Python for Everybody", category: "Development", level: "Beginner", duration: "6 weeks", rating: "4.8", lessons: 24, instructor: "Daniel Kim", description: "Start programming with Python through clear examples and practical exercises.", color: "mint", icon: "code" },
  { id: 3, title: "Digital Marketing Strategy", category: "Business", level: "Intermediate", duration: "5 weeks", rating: "4.7", lessons: 20, instructor: "Olivia Brown", description: "Build a marketing plan, understand your audience, and measure campaign results.", color: "peach", icon: "business" },
  { id: 4, title: "Data Analysis with Excel", category: "Data", level: "Beginner", duration: "3 weeks", rating: "4.9", lessons: 15, instructor: "Michael Chen", description: "Turn raw data into useful insights with spreadsheets, charts, and formulas.", color: "blue", icon: "data" },
  { id: 5, title: "UI/UX Design Essentials", category: "Design", level: "Intermediate", duration: "5 weeks", rating: "4.8", lessons: 22, instructor: "Sophia Martinez", description: "Explore user research, wireframes, prototypes, and accessible interfaces.", color: "pink", icon: "palette" },
  { id: 6, title: "Modern JavaScript", category: "Development", level: "Intermediate", duration: "7 weeks", rating: "4.9", lessons: 28, instructor: "Noah Davis", description: "Understand modern JavaScript and build interactive web experiences.", color: "yellow", icon: "code" },
];

const categories = ["All courses", "Design", "Development", "Business", "Data"];

function CourseIcon({ kind }: { kind: string }) {
  if (kind === "palette") return <Palette size={25} />;
  if (kind === "code") return <Code2 size={25} />;
  if (kind === "business") return <BriefcaseBusiness size={25} />;
  return <ChartNoAxesCombined size={25} />;
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All courses");
  const [level, setLevel] = useState("All levels");
  const [selected, setSelected] = useState<Course | null>(null);
  const [saved, setSaved] = useState<number[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notice, setNotice] = useState("");

  const filtered = useMemo(() => courses.filter((course) => {
    const matchesQuery = `${course.title} ${course.description} ${course.instructor}`.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "All courses" || course.category === category;
    const matchesLevel = level === "All levels" || course.level === level;
    return matchesQuery && matchesCategory && matchesLevel;
  }), [query, category, level]);

  function toggleSaved(id: number) {
    setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
    setNotice(saved.includes(id) ? "Course removed from your learning list." : "Course saved to your learning list.");
    window.setTimeout(() => setNotice(""), 2600);
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="StudyHub home"><span className="brand-mark"><GraduationCap size={22} /></span>study<span>hub</span></a>
        <nav className={mobileOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          <a className="active" href="#catalog" onClick={() => setMobileOpen(false)}>Explore courses</a>
          <a href="#why" onClick={() => setMobileOpen(false)}>How it works</a>
          <a href="#footer" onClick={() => setMobileOpen(false)}>About</a>
        </nav>
        <div className="top-actions"><span className="saved-count">{saved.length} saved</span><a className="sign-in" href="#catalog">Start learning <ArrowRight size={16} /></a></div>
        <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? "Close menu" : "Open menu"}>{mobileOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> YOUR NEXT CHAPTER STARTS HERE</div>
          <h1>Learn skills.<br /><span>Build your future.</span></h1>
          <p>Explore practical online courses designed to help you grow — one lesson at a time.</p>
          <a className="hero-button" href="#catalog">Explore courses <ArrowRight size={17} /></a>
          <div className="hero-trust"><div className="avatar-stack"><i>J</i><i>M</i><i>A</i><i>+</i></div><span><b>2,400+</b> learners growing with us</span></div>
        </div>
        <div className="hero-art" aria-label="Learning illustration">
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
          <div className="art-card card-back"><span className="mini-label">WEEKLY PROGRESS</span><div className="progress-number">78%</div><div className="progress-line"><i /></div><small>You’re doing great!</small></div>
          <div className="art-card card-front"><div className="book-icon"><BookOpen size={35} /></div><div><b>Keep learning</b><small>Small steps, big results.</small></div><CheckCircle2 className="check-icon" size={22} /></div>
          <div className="floating-star star-a">✦</div><div className="floating-star star-b">✧</div><div className="floating-pill">✦ Learn at your pace</div>
        </div>
      </section>

      <section className="stats-strip">
        <div><b>120+</b><span>Expert-led lessons</span></div><div><b>35+</b><span>Practical courses</span></div><div><b>2.4k</b><span>Happy learners</span></div><div><b>4.8/5</b><span>Average rating</span></div>
      </section>

      <section className="catalog section-wrap" id="catalog">
        <div className="section-heading"><div><div className="eyebrow">FIND YOUR PATH</div><h2>Explore our courses</h2><p>Choose a topic, discover something new, and start today.</p></div><div className="catalog-note"><SlidersHorizontal size={17} /> Curated for curious minds</div></div>
        <div className="filters">
          <div className="search-box"><Search size={19} /><input aria-label="Search courses" placeholder="Search courses or instructors..." value={query} onChange={(e) => setQuery(e.target.value)} /><kbd>⌘ K</kbd></div>
          <select aria-label="Filter by level" value={level} onChange={(e) => setLevel(e.target.value)}><option>All levels</option><option>Beginner</option><option>Intermediate</option></select>
        </div>
        <div className="category-row" role="group" aria-label="Course categories">
          {categories.map((item) => <button key={item} className={category === item ? "category-chip selected" : "category-chip"} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <div className="results-line"><span><b>{filtered.length}</b> courses available</span><span>Sort: <b>Most popular</b></span></div>
        <div className="course-grid">
          {filtered.map((course) => <article className="course-card" key={course.id}>
            <div className={`course-visual ${course.color}`}><div className="course-symbol"><CourseIcon kind={course.icon} /></div><span className="course-category">{course.category}</span><button className={saved.includes(course.id) ? "save-button saved" : "save-button"} onClick={() => toggleSaved(course.id)} aria-label={saved.includes(course.id) ? "Remove saved course" : "Save course"}>{saved.includes(course.id) ? "♥" : "♡"}</button><span className="visual-decoration">✳</span></div>
            <div className="course-info"><div className="course-meta"><span>{course.level}</span><span><Clock3 size={14} /> {course.duration}</span></div><h3>{course.title}</h3><p>{course.description}</p><div className="course-bottom"><span className="rating"><Star size={15} fill="currentColor" /> {course.rating} <small>({course.lessons} lessons)</small></span><button className="details-button" onClick={() => setSelected(course)}>View course <ArrowRight size={15} /></button></div><div className="instructor">By {course.instructor}</div></div>
          </article>)}
        </div>
        {filtered.length === 0 && <div className="empty-state"><Search size={30} /><h3>No courses found</h3><p>Try another search term or change the filters.</p><button onClick={() => { setQuery(""); setCategory("All courses"); setLevel("All levels"); }}>Clear filters</button></div>}
      </section>

      <section className="why-section" id="why"><div className="why-inner"><div><div className="eyebrow">LEARNING MADE SIMPLE</div><h2>Your goals.<br /><span>Your pace.</span></h2><p>StudyHub brings useful knowledge into one friendly place. Pick a course, follow the lessons, and celebrate every step forward.</p><a href="#catalog" className="text-link">Find your first course <ArrowRight size={16} /></a></div><div className="why-features"><div><span className="feature-icon lavender"><PlayCircle /></span><b>Learn by doing</b><p>Practical topics and clear lesson paths.</p></div><div><span className="feature-icon mint"><Clock3 /></span><b>Flexible schedule</b><p>Study whenever it works for you.</p></div><div><span className="feature-icon peach"><Star /></span><b>Track your progress</b><p>Keep your learning goals in sight.</p></div></div></div></section>

      <footer id="footer"><a className="brand" href="#"><span className="brand-mark"><GraduationCap size={22} /></span>study<span>hub</span></a><span>© 2026 StudyHub. Learn something new every day.</span><a href="#catalog">Back to courses ↑</a></footer>

      {notice && <div className="toast" role="status">{notice}</div>}
      {selected && <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}><section className="course-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close course details"><X /></button><div className={`modal-icon ${selected.color}`}><CourseIcon kind={selected.icon} /></div><div className="eyebrow">{selected.category} COURSE</div><h2 id="modal-title">{selected.title}</h2><p>{selected.description}</p><div className="modal-facts"><span><Clock3 size={16} /> {selected.duration}</span><span><BookOpen size={16} /> {selected.lessons} lessons</span><span><Star size={16} /> {selected.rating} rating</span></div><p className="modal-instructor">Instructor: <b>{selected.instructor}</b></p><button className="hero-button modal-cta" onClick={() => { setSelected(null); setNotice("You’re on the list! Course enrolment is a demo feature."); window.setTimeout(() => setNotice(""), 3000); }}>Start this course <ArrowRight size={16} /></button><small className="demo-note">Demo project: enrolment is illustrative.</small></section></div>}
    </main>
  );
}
