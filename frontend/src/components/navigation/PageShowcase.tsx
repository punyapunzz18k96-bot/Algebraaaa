import { useCallback, useEffect, useMemo, useRef, useState, type TouchEvent, type WheelEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bell,
  Calendar,
  Camera,
  CheckSquare,
  FileText,
  FolderKanban,
  LayoutDashboard,
  Megaphone,
  UserCircle,
  Users,
  X,
} from 'lucide-react';
import type { UserRole } from '../../types';
import dashboardPreview from '../../assets/previews/dashboard.svg';
import dashboardLiveVideo from '../../assets/previews/dashboard-live.mp4';
import projectsPreview from '../../assets/previews/projects.svg';
import projectsLiveVideo from '../../assets/previews/projects-live.mp4';
import teamsPreview from '../../assets/previews/teams.svg';
import tasksPreview from '../../assets/previews/tasks.svg';
import tasksLiveVideo from '../../assets/previews/tasks-live.mp4';
import attendancePreview from '../../assets/previews/attendance.svg';
import attendanceLiveVideo from '../../assets/previews/attendance-live.mp4';
import meetingsPreview from '../../assets/previews/meetings.svg';
import meetingsLiveVideo from '../../assets/previews/meetings-live.mp4';
import documentsPreview from '../../assets/previews/documents.svg';
import documentsLiveVideo from '../../assets/previews/documents-live.mp4';
import analyticsPreview from '../../assets/previews/analytics.svg';
import analyticsLiveVideo from '../../assets/previews/analytics-live.mp4';
import announcementsPreview from '../../assets/previews/announcements.svg';
import announcementsLiveVideo from '../../assets/previews/announcements-live.mp4';
import notificationsPreview from '../../assets/previews/notifications.svg';
import notificationsLiveVideo from '../../assets/previews/notifications-live.mp4';
import profilePreview from '../../assets/previews/profile.svg';
import profileLiveVideo from '../../assets/previews/profile-live.mp4';

interface ShowcaseItem {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  image: string;
  video?: string;
  allowedRoles: UserRole[];
}

const ALL_ROLES: UserRole[] = [
  'ADMIN',
  'CEO',
  'DIRECTOR',
  'COORDINATOR',
  'PROJECT_MANAGER',
  'TEAM_LEADER',
  'MEMBER',
];

const MANAGEMENT_ROLES: UserRole[] = ['ADMIN', 'CEO', 'DIRECTOR', 'COORDINATOR'];

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, image: dashboardPreview, video: dashboardLiveVideo, allowedRoles: ALL_ROLES },
  { to: '/projects', label: 'Projects', icon: FolderKanban, image: projectsPreview, video: projectsLiveVideo, allowedRoles: ALL_ROLES },
  { to: '/teams', label: 'Members Directory', icon: Users, image: teamsPreview, allowedRoles: MANAGEMENT_ROLES },
  { to: '/tasks', label: 'Tasks & Progress', icon: CheckSquare, image: tasksPreview, video: tasksLiveVideo, allowedRoles: ALL_ROLES },
  { to: '/attendance', label: 'Attendance & Leave', icon: Camera, image: attendancePreview, video: attendanceLiveVideo, allowedRoles: ALL_ROLES },
  { to: '/meetings', label: 'Meetings', icon: Calendar, image: meetingsPreview, video: meetingsLiveVideo, allowedRoles: ALL_ROLES },
  { to: '/documents', label: 'Documents', icon: FileText, image: documentsPreview, video: documentsLiveVideo, allowedRoles: ALL_ROLES },
  { to: '/analytics', label: 'Analytics & Reports', icon: BarChart3, image: analyticsPreview, video: analyticsLiveVideo, allowedRoles: ALL_ROLES },
  { to: '/announcements', label: 'Announcements', icon: Megaphone, image: announcementsPreview, video: announcementsLiveVideo, allowedRoles: ALL_ROLES },
  { to: '/notifications', label: 'Notifications', icon: Bell, image: notificationsPreview, video: notificationsLiveVideo, allowedRoles: ALL_ROLES },
  { to: '/profile', label: 'My Profile & Skills', icon: UserCircle, image: profilePreview, video: profileLiveVideo, allowedRoles: ALL_ROLES },
];

const SLICES = 12;
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const wrap180 = (deg: number) => ((((deg + 180) % 360) + 360) % 360) - 180;

interface PageShowcaseProps {
  role: UserRole;
  onClose: () => void;
}

export default function PageShowcase({ role, onClose }: PageShowcaseProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const items = useMemo(
    () => SHOWCASE_ITEMS.filter((item) => item.allowedRoles.includes(role)),
    [role]
  );
  const len = items.length;
  const pageAngle = 360 / len;
  const autoSpeed = pageAngle / 3.6; // degrees per second — one full page every ~3.6s

  const initialIndex = Math.max(
    0,
    items.findIndex((item) =>
      item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to)
    )
  );

  // Continuous cylinder rotation in degrees (fractional, never snaps)
  const [rotation, setRotation] = useState(initialIndex * pageAngle);
  const rotationRef = useRef(initialIndex * pageAngle);
  const velocityRef = useRef(autoSpeed);
  const targetRef = useRef<number | null>(null);
  const lastScrollAt = useRef(0);
  const hoveredRef = useRef<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const selectedRef = useRef<number | null>(null);
  const selectedSourceRef = useRef<'hover' | 'dot' | null>(null);
  const lastHoverSelectAt = useRef(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const sliceCanvasRefs = useRef<Map<string, HTMLCanvasElement>>(new Map());
  const geomRef = useRef({ pageArc: 730, pageHeight: 475, sliceArc: 60.8 });
  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth,
    height: window.innerHeight,
  }));

  useEffect(() => {
    const onResize = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Continuous revolving flow — scroll adds momentum, then eases back to idle drift.
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const idleSpeed = reducedMotion ? 0 : autoSpeed;
    const driftSpeed = (now: number) =>
      selectedRef.current === null &&
      hoveredRef.current === null &&
      now - lastScrollAt.current > 450
        ? idleSpeed
        : 0;
    let raf = 0;
    let prev = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - prev) / 1000, 0.05);
      prev = now;

      if (targetRef.current !== null) {
        const diff = targetRef.current - rotationRef.current;
        if (Math.abs(diff) < 0.1) {
          rotationRef.current = targetRef.current;
          targetRef.current = null;
          velocityRef.current = driftSpeed(now);
        } else {
          velocityRef.current = clamp(diff * 2.6, -180, 180);
        }
      } else {
        const drift = driftSpeed(now);
        velocityRef.current += (drift - velocityRef.current) * Math.min(1, dt * 2.2);
      }

      rotationRef.current += velocityRef.current * dt;
      setRotation(rotationRef.current);
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [autoSpeed]);

  const activeIndex = ((Math.round(rotation / pageAngle) % len) + len) % len;

  const select = useCallback((item: ShowcaseItem) => {
    navigate(item.to);
    onClose();
  }, [navigate, onClose]);

  const releaseSelection = useCallback(() => {
    selectedRef.current = null;
    selectedSourceRef.current = null;
  }, []);

  const nudge = useCallback((direction: number) => {
    releaseSelection();
    lastScrollAt.current = performance.now();
    targetRef.current = null;
    velocityRef.current = clamp(velocityRef.current + direction * pageAngle * 2.4, -180, 180);
  }, [pageAngle, releaseSelection]);

  const glideTo = useCallback((index: number, source: 'hover' | 'dot') => {
    const current = rotationRef.current;
    const targetPage = index * pageAngle;
    const diff = wrap180(targetPage - current);
    targetRef.current = current + diff;
    selectedRef.current = index;
    selectedSourceRef.current = source;
    lastScrollAt.current = 0;
  }, [pageAngle]);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nudge(1);
      if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nudge(-1);
      if (event.key === 'Enter') select(items[activeIndex]);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, items, nudge, onClose, select]);

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    const delta = Math.abs(event.deltaY) >= Math.abs(event.deltaX)
      ? event.deltaY
      : event.deltaX;
    if (Math.abs(delta) < 4) return;
    releaseSelection();
    lastScrollAt.current = performance.now();
    targetRef.current = null;
    // Scrolling down/right revolves the cylinder right-to-left
    velocityRef.current = clamp(velocityRef.current + delta * 0.09, -180, 180);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (!touchStart.current) return;
    const dx = event.changedTouches[0].clientX - touchStart.current.x;
    const dy = event.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    const delta = Math.abs(dx) >= Math.abs(dy) ? dx : dy;
    if (Math.abs(delta) < 20) return;
    nudge(delta < 0 ? 1 : -1);
  };

  // Cylinder geometry: circumference holds all pages seamlessly
  const isMobile = viewport.width < 768;
  const arcWidth = Math.min(
    viewport.width * (isMobile ? 0.86 : 0.62),
    760,
    Math.max(320, (viewport.height - 260) * 1.6)
  );
  const pageHeight = arcWidth * (500 / 800);
  const radius = (arcWidth * len) / (2 * Math.PI);
  const pageArc = arcWidth * 0.96;
  const sliceArc = pageArc / SLICES;
  const sliceSpan = (pageAngle * 0.96) / SLICES;

  useEffect(() => {
    geomRef.current = { pageArc, pageHeight, sliceArc };
  }, [pageArc, pageHeight, sliceArc]);

  // Project any video-backed slide cleanly across its curved 3D cylinder canvas slices.
  useEffect(() => {
    const videoItems = items.filter((item) => Boolean(item.video));
    if (videoItems.length === 0) return;

    videoItems.forEach((item) => {
      const video = videoRefs.current[item.to];
      if (video) {
        video.muted = true;
        void video.play().catch(() => {});
      }
    });

    let rafId = 0;
    const drawFrame = () => {
      const { pageArc: curPageArc, pageHeight: curPageHeight, sliceArc: curSliceArc } = geomRef.current;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.max(1, Math.round((curSliceArc + 1.2) * dpr));
      const targetH = Math.max(1, Math.round(curPageHeight * dpr));

      videoItems.forEach((item) => {
        const video = videoRefs.current[item.to];
        if (!video || video.readyState < 2 || video.videoWidth <= 0 || video.videoHeight <= 0) {
          return;
        }
        const stamp = `${video.currentTime.toFixed(4)}:${targetW}x${targetH}`;
        const vw = video.videoWidth;
        const vh = video.videoHeight;

        for (let k = 0; k < SLICES; k++) {
          const canvas = sliceCanvasRefs.current.get(`${item.to}:${k}`);
          if (!canvas) continue;
          if (canvas.width !== targetW || canvas.height !== targetH) {
            canvas.width = targetW;
            canvas.height = targetH;
          } else if (canvas.dataset.painted === stamp) {
            continue;
          }

          const ctx = canvas.getContext('2d');
          if (!ctx) continue;

          const sx = (k / SLICES) * vw;
          const sw = Math.min(vw - sx, ((curSliceArc + 1.2) / curPageArc) * vw);
          if (sw > 0) {
            ctx.drawImage(video, sx, 0, sw, vh, 0, 0, targetW, targetH);
            canvas.dataset.painted = stamp;
          }
        }
      });

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(rafId);
  }, [items]);
  const activeItem = items[activeIndex];
  const ActiveIcon = activeItem.icon;

  return (
    <div
      className="page-showcase fixed inset-0 z-50 flex flex-col overflow-hidden bg-[#0a0a0a] text-white"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label="Page showcase"
    >
      <div className="flex shrink-0 items-center justify-between px-5 py-4 lg:px-10">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f97316]">
            IPDC • Depth Creates Advantage
          </p>
          <h2 className="font-display mt-1 text-xl font-bold tracking-wide sm:text-2xl">
            Explore Pages
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close page showcase"
          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-neutral-700 bg-neutral-900 text-white transition hover:border-[#f97316] hover:text-[#f97316]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div
        className="page-showcase-stage relative flex-1 overflow-hidden"
        onMouseLeave={() => {
          hoveredRef.current = null;
          setHoveredIndex(null);
          if (selectedSourceRef.current === 'hover') releaseSelection();
        }}
      >
        {items
          .filter((item) => Boolean(item.video))
          .map((item) => (
            <video
              key={item.to}
              ref={(el) => {
                videoRefs.current[item.to] = el;
              }}
              src={item.video}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              className="pointer-events-none fixed left-0 top-0 h-px w-px opacity-0"
            />
          ))}
        {/* The revolving cylindrical drum */}
        <div
          className="page-showcase-rotor"
          style={{
            transform: `translateZ(${-radius}px) rotateY(${-rotation}deg)`,
          }}
        >
          {items.map((item, index) => {
            const theta = wrap180(index * pageAngle - rotation);
            if (Math.abs(theta) > 110 + pageAngle / 2) return null;
            const isActive = index === activeIndex;
            const isHovered = hoveredIndex === index;
            const isHighlighted = isActive || isHovered;
            return (
              <div
                key={item.to}
                className="page-showcase-page"
                onMouseEnter={() => {
                  const now = performance.now();
                  if (now - lastHoverSelectAt.current < 650) return;
                  lastHoverSelectAt.current = now;
                  hoveredRef.current = index;
                  setHoveredIndex(index);
                  glideTo(index, 'hover');
                }}
                style={
                  isHovered
                    ? { transform: 'scale3d(1.12, 1.12, 1.12)', zIndex: 100 }
                    : undefined
                }
              >
                {Array.from({ length: SLICES }, (_, k) => {
                  const offsetInPage = (k + 0.5 - SLICES / 2) * sliceSpan;
                  // Fixed position on the drum; the rotor supplies the continuous spin
                  const baseTheta = index * pageAngle + offsetInPage;
                  const visualTheta = theta + offsetInPage;
                  if (Math.abs(visualTheta) > 95) return null;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => select(item)}
                      aria-label={`Open ${item.label}`}
                      className={`page-showcase-slice ${
                        isHighlighted ? 'is-highlighted' : ''
                      } ${isHovered ? 'is-hovered' : ''} ${
                        k === 0 ? 'is-corner-left' : ''
                      } ${k === SLICES - 1 ? 'is-corner-right' : ''}`}
                      style={{
                        width: `${sliceArc + 1.2}px`,
                        height: `${pageHeight}px`,
                        transform: `rotateY(${baseTheta}deg) translateZ(${radius}px) translate(-50%, -50%)`,
                        backgroundImage: `url(${item.image})`,
                        backgroundSize: `${pageArc}px ${pageHeight}px`,
                        backgroundPosition: `-${k * sliceArc}px 0`,
                        zIndex: Math.round(Math.cos((visualTheta * Math.PI) / 180) * 100),
                      }}
                    >
                      {item.video && (
                        <canvas
                          ref={(el) => {
                            const key = `${item.to}:${k}`;
                            if (el) sliceCanvasRefs.current.set(key, el);
                            else sliceCanvasRefs.current.delete(key);
                          }}
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: k === 0 ? 0 : -3,
                            width:
                              k === 0 || k === SLICES - 1
                                ? 'calc(100% + 3px)'
                                : 'calc(100% + 6px)',
                            height: '100%',
                            display: 'block',
                            pointerEvents: 'none',
                          }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Soft cylindrical glow behind the drum */}
        <div className="page-showcase-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <button
          type="button"
          onClick={() => select(activeItem)}
          className="page-showcase-active-label absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full border border-[#f97316] bg-[#0a0a0a]/95 px-5 py-2.5 text-white shadow-[0_0_24px_rgba(249,115,22,0.35)] transition hover:bg-[#f97316]"
        >
          <ActiveIcon className="h-4 w-4 text-[#f97316]" />
          <span className="font-display text-sm font-bold tracking-wide">{activeItem.label}</span>
          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#f97316]">
            Open →
          </span>
        </button>

        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label="Previous page"
          className="page-showcase-nav left-3 sm:left-8"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label="Next page"
          className="page-showcase-nav right-3 sm:right-8"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>

      <div className="flex shrink-0 flex-col items-center gap-3 px-5 py-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {items.map((item, index) => (
            <button
              key={item.to}
              type="button"
              onClick={() => glideTo(index, 'dot')}
              aria-label={`Show ${item.label}`}
              className={`h-1.5 rounded-full transition-all ${
                index === activeIndex
                  ? 'w-7 bg-[#f97316] shadow-[0_0_12px_rgba(249,115,22,0.85)]'
                  : 'w-1.5 bg-neutral-600 hover:bg-neutral-400'
              }`}
            />
          ))}
        </div>
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500">
          Cylindrical flow • Scroll to rotate • Click a page to open
        </p>
      </div>
    </div>
  );
}
