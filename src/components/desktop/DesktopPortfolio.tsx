"use client";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createPortal } from "react-dom";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  Archive,
  BookOpen,
  BriefcaseBusiness,
  Bug,
  CalendarDays,
  Camera,
  Clapperboard,
  Clock3,
  Compass,
  Database,
  ExternalLink,
  Flower2,
  Gamepad2,
  Globe2,
  GraduationCap,
  Headphones,
  Rocket,
  Mic,
  Heart,
  House,
  Lightbulb,
  Presentation,
  Store,
  Link as LinkIcon,
  Mail,
  MapPin,
  MessageCircle,
  Network,
  PartyPopper,
  Send,
  Sparkles,
  Star,
  Terminal,
  Tv,
  Users,
  Wrench,
  Pencil,
  Trash2,
  X,
  Zap,
} from "lucide-react";
import { businessFaq, businessOpportunities, eventShortcut, independentPractice, practiceStats, isEventPast, mapEvent, navigation, navNewBadge, projects, ventures, type DesktopSection, type Venture } from "@/data/desktop";
import characterImage from "@/assets/web/yangyang-character.webp";
import aboutCharacter from "@/assets/web/character-about.png";
import workCharacter from "@/assets/web/character-work.png";
import communityCharacter from "@/assets/web/character-community.png";
import funCharacter from "@/assets/web/character-fun.png";
import linksCharacter from "@/assets/web/character-links.png";
import contactCharacter from "@/assets/web/character-contact.png";
import backyardOrchard from "@/assets/optimized/yangyang-backyard-orchard.webp";
import backyardOrchardSmall from "@/assets/optimized/yangyang-backyard-orchard-1024.webp";
import bootcampLifecycleImage from "@/assets/web/data-engineering-bootcamp.png";
import homeEssentialsImage from "@/assets/web/home-essentials.jpg";
import renJunLogo from "../../../assets/logo.jpg";
import homeEssentialsTikTokImage from "@/assets/optimized/tiktok.webp";
import oudenTagImage from "@/assets/optimized/ouden-tag.webp";
import mercyBookImage from "@/assets/仁慈的关系.jpg";
import nexusBookImage from "@/assets/智人之上.jpg";
import alchemistBookImage from "@/assets/牧羊少年奇幻之旅.jpg";
import phoenixProjectBookImage from "@/assets/the-phoenix-project.jpg";
import educatedBookImage from "@/assets/educated.jpg";
import cloudShopBookImage from "@/assets/books/cloud-shop.jpg";
import navalAlmanackBookImage from "@/assets/books/naval-almanack.jpg";
import hammerPhilosophyImage from "@/assets/books/friend-hammer-philosophy.jpg";
import soWhatPodcastImage from "../../../assets/so_what.jpg";
import jokeShopImage from "@/assets/friends/joke-shop-card-v2.jpg";
import chatAndChillImage from "@/assets/optimized/chat_chil.webp";
import growWithRuiImage from "../../../assets/grow-with-rui-card.png";
import lunaWenBlogImage from "../../../assets/friends_or.jpg";
import arinaDevImage from "@/assets/friends/arina-card-v2.jpg";
import camMicTestImage from "@/assets/friends/cammictest.jpg";
import huTouchUIImage from "@/assets/friends/hutouchui.jpg";
import kenChenImage from "@/assets/optimized/ken-chen.webp";
import xiangyuzhouImage from "@/assets/friends/xiangyuzhou-portfolio.jpg";
import pingchengTechImage from "@/assets/friends/pingcheng-tech.jpg";
import skyNovaImage from "@/assets/friends/sky-nova.jpg";
import gulaAppIcon from "@/assets/friends/gula-app-icon.jpg";
import ellaLiuPortfolioImage from "@/assets/friends/ella-liu-portfolio.jpg";
import chlorophyllLearnImage from "@/assets/friends/chlorophyll-learn.jpg";
import mapXiaohongshuImage from "../../../assets/Make AI Practical Xiaohongshu.png";
import makeAiPracticalImage from "../../../assets/make_ai_practical.jpg";
import mapEventPoster from "@/assets/optimized/map-muse-session-2026.webp";
import aiWorkshopImage from "@/assets/optimized/ai_workshop.webp";
import workshopFeedbackImage from "@/assets/optimized/workshop_feedback.webp";
import bookClubSessionOneImage from "@/assets/optimized/book_club_1.webp";
import bookClubSessionTwoImage from "@/assets/optimized/book_club_2_23082026.webp";
import potteryOneImage from "@/assets/web/pottery_1.webp";
import potteryTwoImage from "@/assets/web/pottery_2.webp";
import potteryThreeImage from "@/assets/web/pottery_3.webp";
import splitFictionImage from "@/assets/optimized/split-fiction.webp";
import itTakesTwoImage from "@/assets/optimized/it_takes_two.webp";
import hogwartsLegacyImage from "@/assets/optimized/hogwarts_legacy.webp";
import pokemonGoImage from "@/assets/pokemon_go.png";
import fanRenImage from "@/assets/optimized/donghua-fan-ren.webp";
import guangYinImage from "@/assets/optimized/donghua-guang-yin.webp";
import muShenImage from "@/assets/optimized/donghua-mu-shen.webp";
import xianNiImage from "@/assets/donghua-xian-ni.jpg";
import jianLaiImage from "@/assets/optimized/donghua-jian-lai.webp";
import digitalTwinsCertificate from "@/assets/omdena/omdena-digitaltwins-cert.jpg";
import skyMapsCertificate from "@/assets/omdena/omdena-skymaps-cert.jpg";
import needEnergyImage from "@/assets/omdena/omdena-needenergy.jpg";
import needEnergyCertificate from "@/assets/omdena/omdena-needenergy-cert.jpg";
import brainpoolCertificate from "@/assets/omdena/omdena-brainpool-cert.jpg";
import { trackEvent } from "@/components/analytics/GoogleAnalytics";

const navIcons = {
  overview: House,
  about: Compass,
  work: Archive,
  business: Store,
  community: Network,
  fun: PartyPopper,
  links: Globe2,
  contact: Send,
};
type Language = "en" | "zh";

// Whether a date (end of day, Melbourne) has passed: the static HTML uses the build time, the browser re-checks with its own clock.
const noSubscribe = () => () => {};
function useDateIsPast(date: string) {
  return useSyncExternalStore(
    noSubscribe,
    () => isEventPast(date, Date.now()),
    () => isEventPast(date, Number(process.env.BUILD_TIME) || Date.now()),
  );
}
function useMapEventIsPast() {
  return useDateIsPast(mapEvent.date);
}
const languageStorageKey = "portfolio-language";
const focusReturnStorageKey = "portfolio-focus-return";
const tr = (language: Language, en: string, zh: string) =>
  language === "zh" ? zh : en;
const characterPoses: Record<DesktopSection, StaticImageData> = {
  overview: characterImage,
  about: aboutCharacter,
  work: workCharacter,
  business: workCharacter,
  community: funCharacter,
  fun: communityCharacter,
  links: linksCharacter,
  contact: contactCharacter,
};

function PersistentFooter({ language }: { language: Language }) {
  return (
    <footer className="desktop-footer">
      <div className="footer-socials">
        <a
          href="https://www.linkedin.com/in/yangyangcai"
          target="_blank"
          rel="noreferrer"
          aria-label={tr(language, "LinkedIn", "领英")}
        >
          <LinkedInMark />
        </a>
        <a
          href="https://github.com/DANancy"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
        >
          <GitHubMark />
        </a>
        <a
          href="mailto:yangyangcai.au@gmail.com"
          aria-label={tr(language, "Email Yangyang", "给阳阳发邮件")}
        >
          <Mail aria-hidden="true" />
        </a>
      </div>
      <span>
        {"\u00a9"} 2026 {tr(language, "Yangyang Cai", "\u8521\u9633\u9633")}
      </span>
    </footer>
  );
}

export function DesktopPortfolio({
  initialSection = "overview",
}: {
  initialSection?: DesktopSection;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const active = initialSection;
  const language: Language = pathname.startsWith("/zh-hans") ? "zh" : "en";
  const windowRef = useRef<HTMLElement>(null);
  const changeLanguage = useCallback(
    (nextLanguage: Language) => {
      try {
        window.localStorage.setItem(languageStorageKey, nextLanguage);
      } catch {}
      const basePath = active === "overview" ? "/" : "/" + active + "/";
      router.push(nextLanguage === "zh" ? "/zh-hans" + basePath : basePath);
    },
    [active, router],
  );
  const openSection = useCallback(
    (section: DesktopSection) => {
      if (active === "overview" && section !== "overview") {
        try {
          window.sessionStorage.setItem(focusReturnStorageKey, section);
        } catch {}
      }
      const basePath = section === "overview" ? "/" : "/" + section + "/";
      router.push(language === "zh" ? "/zh-hans" + basePath : basePath);
    },
    [active, language, router],
  );
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") openSection("overview");
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [openSection]);
  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-Hans" : "en";
  }, [language]);
  useEffect(() => {
    if (active === "overview") return;
    const frame = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      windowRef.current?.scrollTo({ top: 0, behavior: "auto" });
      windowRef.current
        ?.querySelector<HTMLElement>(".contact-page")
        ?.scrollTo({ top: 0, behavior: "auto" });
      windowRef.current?.focus({ preventScroll: true });
      // Deep links such as /links/#guestbook land on that block instead of the top.
      const hash = window.location.hash.slice(1);
      const target = hash ? windowRef.current?.querySelector<HTMLElement>(`#${CSS.escape(hash)}`) : null;
      if (target) {
        target.scrollIntoView({ block: "start", behavior: "auto" });
        // On desktop the window panel scrolls; scrollIntoView also nudges the page behind it, so undo that.
        const panel = windowRef.current;
        if (panel && panel.scrollHeight > panel.clientHeight) {
          panel.closest<HTMLElement>(".desktop-shell")?.scrollTo({ top: 0 });
          window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        }
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [active]);
  useEffect(() => {
    if (active !== "overview") return;
    const resetOverviewScroll = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      windowRef.current?.scrollTo({ top: 0, behavior: "auto" });
      windowRef.current
        ?.querySelector<HTMLElement>(".overview-content")
        ?.scrollTo({ top: 0, left: 0, behavior: "auto" });
    };
    resetOverviewScroll();
    const frame = requestAnimationFrame(resetOverviewScroll);
    const timer = window.setTimeout(resetOverviewScroll, 120);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, [active, language]);
  useEffect(() => {
    if (active !== "overview") return;
    let returnTarget = "";
    try {
      returnTarget = window.sessionStorage.getItem(focusReturnStorageKey) ?? "";
      window.sessionStorage.removeItem(focusReturnStorageKey);
    } catch {}
    if (!returnTarget) return;
    const frame = requestAnimationFrame(() =>
      windowRef.current
        ?.querySelector<HTMLElement>(`[data-section-trigger="${returnTarget}"]`)
        ?.focus({ preventScroll: true }),
    );
    return () => cancelAnimationFrame(frame);
  }, [active]);
  useEffect(() => {
    if (active !== "overview")
      trackEvent("portfolio_section_view", {
        section: active,
        language,
      });
  }, [active, language]);
  const activeItem = navigation.find((item) => item.id === active);
  const windowLabel =
    active === "overview"
      ? tr(language, "Portfolio overview", "作品集概览")
      : tr(
          language,
          `${activeItem?.label ?? active} section`,
          `${activeItem?.labelZh ?? active}页面`,
        );
  return (
    <main
      className="desktop-shell"
      data-language={language}
      data-section={active}
      onPointerDown={(event) => {
        if (active !== "overview" && event.target === event.currentTarget)
          openSection("overview");
      }}
    >
      <LanguageSwitch language={language} onLanguageChange={changeLanguage} />
      <a className="skip-link" href="#portfolio-window">
        {tr(language, "Skip to portfolio content", "跳到作品集内容")}
      </a>
      <div className="desktop-noise" aria-hidden />
      <div className="window-stage">
        <section
          ref={windowRef}
          id="portfolio-window"
          tabIndex={-1}
          className={`desktop-window ${active === "overview" ? "overview-window" : "section-window"}`}
          aria-label={windowLabel}
          role="region"
        >
          <WindowBar title={windowTitle(active)} />
          {active === "overview" && (
            <Overview
              key={`overview-${language}`}
              language={language}
            />
          )}{" "}
          {active === "about" && <About language={language} />}{" "}
          {active === "work" && <Work language={language} />}{" "}
          {active === "business" && <Business language={language} />}{" "}
          {active === "community" && <Community language={language} />}{" "}
          {active === "fun" && <Fun language={language} />}{" "}
          {active === "links" && <Links language={language} />}{" "}
          {active === "contact" && <Contact language={language} />}
          {active !== "overview" && (
            <SubpageNavigation
              active={active}
              language={language}
            />
          )}
          {active === "overview" && (
            <div className="window-status">
              <span>
                <i />{" "}
                {tr(language, "Dance with data and AI", "与数据和 AI 共舞")}
              </span>
              <span>
                <i className="amber-dot" />{" "}
                {tr(language, "Feedback is a gift", "反馈是一份礼物")}
              </span>
              <span className="status-right">
                &#10019; {tr(language, "Just do it", "先行动起来")}
              </span>
            </div>
          )}
        </section>
        <Character key={active} active={active} language={language} />
        {active !== "overview" && (
          <button
            className="desktop-floating-close"
            onClick={() => openSection("overview")}
            aria-label={tr(
              language,
              `Close ${activeItem?.label ?? active} window`,
              `关闭${activeItem?.labelZh ?? active}窗口`,
            )}
          >
            <span className="sunflower-close" aria-hidden="true">
              <Flower2 />
              <X />
            </span>
          </button>
        )}
      </div>
      {active === "overview" && (
        <footer className="desktop-footer">
          <div className="footer-socials">
            <a
              href="https://www.linkedin.com/in/yangyangcai"
              target="_blank"
              rel="noreferrer"
              aria-label={tr(language, "LinkedIn", "领英")}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
              </svg>
            </a>
            <a
              href="https://github.com/DANancy"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.39.97.1-.75.4-1.27.74-1.56-2.57-.29-5.27-1.28-5.27-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.75 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.71 5.38-5.29 5.67.42.36.79 1.06.79 2.14v3.05c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
              </svg>
            </a>
            <a
              href="mailto:yangyangcai.au@gmail.com"
              aria-label={tr(language, "Email Yangyang", "给阳阳发邮件")}
            >
              <Mail aria-hidden="true" />
            </a>
          </div>
          <span>&copy; 2026 {tr(language, "Yangyang Cai", "蔡阳阳")}</span>
        </footer>
      )}
      {active !== "overview" && <PersistentFooter language={language} />}
      <InterestPanel language={language} />
      <div className="original-fruit-background" aria-hidden>
        {/* Decorative backdrop: load after text-critical files, and send phones a smaller copy. */}
        <picture>
          <source media="(max-width: 760px)" srcSet={backyardOrchardSmall.src} />
          <Image src={backyardOrchard} alt="" sizes="100vw" loading="eager" fetchPriority="low" />
        </picture>
      </div>
    </main>
  );
}

function InterestPanel({ language, showTrigger = true }: { language: Language; showTrigger?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [otherSelected, setOtherSelected] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error" | "too_fast" | "rate_limited">("idle");
  const mountedAtRef = useRef(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const interests = [
    ["Mentoring & Interview Guidance", "导师辅导与面试指导"],
    ["AI Data Engineering Bootcamp", "AI 数据工程训练营"],
    ["Practical AI Workshop", "实用 AI 工作坊"],
    ["Build Something Together", "一起合作做项目"],
  ];

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  const submitInterest = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitState("submitting");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const selectedInterests = formData.getAll("interest").map(String);
    try {
      if (formsEndpoint) {
        // Form-encoded body keeps this a simple CORS request (no preflight), which Apps Script requires.
        const response = await fetch(formsEndpoint, {
          method: "POST",
          body: new URLSearchParams({
            type: "interest",
            email: String(formData.get("email") ?? ""),
            interests: selectedInterests.join(", "),
            details: String(formData.get("otherInterest") ?? ""),
            language,
            website: String(formData.get("website") ?? ""),
            elapsedMs: String(Date.now() - mountedAtRef.current),
          }),
        });
        const data = (await response.json()) as { ok: boolean; error?: string };
        if (!data.ok) {
          setSubmitState(data.error === "too_fast" || data.error === "rate_limited" ? data.error : "error");
          return;
        }
      } else {
        const response = await fetch("https://formsubmit.co/ajax/yangyangcai.au@gmail.com", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: "New Website Interest Registration",
            email: formData.get("email"),
            interests: selectedInterests.join(", "),
            other_session_details: formData.get("otherInterest") || "Not provided",
          }),
        });
        if (!response.ok) throw new Error("Submission failed");
      }
      setSubmitState("success");
      // GA4 recommended lead event, so form sign-ups can be counted as conversions.
      trackEvent("generate_lead", { form: "interest", interests: selectedInterests.join(", "), language });
      form.reset();
      setOtherSelected(false);
    } catch {
      setSubmitState("error");
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    panelRef.current?.querySelector<HTMLElement>("input")?.focus();
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [isOpen]);

  useEffect(() => {
    const openPanel = () => setIsOpen(true);
    window.addEventListener("open-business-interest", openPanel);
    return () => window.removeEventListener("open-business-interest", openPanel);
  }, []);

  return (
    <div className={`interest-drawer ${isOpen ? "is-open" : ""}`}>
      {isOpen && (
        <button
          className="interest-backdrop"
          type="button"
          aria-label={tr(language, "Close interest form", "关闭意向登记表")}
          onClick={() => setIsOpen(false)}
        />
      )}
      {showTrigger && <button
        ref={triggerRef}
        className="interest-trigger"
        type="button"
        aria-expanded={isOpen}
        aria-controls="interest-panel"
        onClick={() => setIsOpen((value) => !value)}
      >
        <Sparkles aria-hidden="true" />
        <span>{tr(language, "Register interest", "登记意向")}</span>
      </button>}
      <div
        ref={panelRef}
        id="interest-panel"
        className="interest-panel"
        role="dialog"
        aria-modal={isOpen ? "true" : undefined}
        aria-hidden={!isOpen}
        aria-labelledby="interest-panel-title"
      >
        <header>
          <div>
            <span><Sparkles aria-hidden="true" /> {tr(language, "Let’s learn or build together", "一起学习或共创")}</span>
            <h2 id="interest-panel-title">{tr(language, "Register your interest", "登记您的意向")}</h2>
            <p>{tr(language, "Tell me what you would like to learn, explore, or build together. I’ll reply when there’s a suitable opportunity.", "告诉我您想学习、探索或一起建设的方向。有合适的机会时，我会与您联系。")}</p>
          </div>
          <button type="button" onClick={() => setIsOpen(false)} aria-label={tr(language, "Close", "关闭")}>
            <X aria-hidden="true" />
          </button>
        </header>
        {submitState === "success" ? (
          <div className="interest-success" role="status">
            <span><Send aria-hidden="true" /></span>
            <h3>{tr(language, "Successfully Submitted", "提交成功")}</h3>
            <p>{tr(language, "Thank you for registering your interest. I’ve received your details and will be in touch when a relevant opportunity is available.", "感谢您登记意向。我已收到您的信息，有合适的机会时会与您联系。")}</p>
            <button type="button" onClick={() => { setSubmitState("idle"); setIsOpen(false); }}>
              {tr(language, "Done", "完成")}
            </button>
          </div>
        ) : <form onSubmit={submitInterest}>
          <input type="hidden" name="_subject" value="New website interest registration" />
          <input type="hidden" name="_captcha" value="false" />
          <input className="guestbook-honeypot" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <fieldset className="interest-session-fieldset">
            <legend><span>1</span>{tr(language, "Choose What Interests You", "选择您感兴趣的方向")}</legend>
            <div className="interest-options">
              {interests.map(([en, zh]) => (
                <label key={en}>
                  <input type="checkbox" name="interest" value={en} />
                  <span>{tr(language, en, zh)}</span>
                </label>
              ))}
              <label className="interest-option-other">
                <input
                  type="checkbox"
                  name="interest"
                  value="Other Interest"
                  checked={otherSelected}
                  onChange={(event) => setOtherSelected(event.target.checked)}
                />
                <span>{tr(language, "Other Interest", "其他方向")}</span>
              </label>
            </div>
          </fieldset>
          {otherSelected && (
            <label className="interest-custom-session">
              <span>{tr(language, "Tell Me What You’re Interested In", "请告诉我您感兴趣的内容")}</span>
              <textarea
                name="otherInterest"
                rows={3}
                placeholder={tr(language, "Describe the session, topic, or support you’re looking for…", "请描述您希望参加的活动、主题或需要的支持……")}
                required
                autoFocus
              />
            </label>
          )}
          <label className="interest-email">
            <span><i>2</i>{tr(language, "Your Email Address", "您的邮箱地址")}</span>
            <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          </label>
          {(submitState === "error" || submitState === "too_fast" || submitState === "rate_limited") && (
            <p className="interest-submit-error" role="alert">
              {submitState === "too_fast"
                ? tr(language, "That was quick! Please wait a few seconds and submit again.", "提交得太快啦，请稍等几秒再试。")
                : submitState === "rate_limited"
                  ? tr(language, "Lots of submissions right now. Please try again a little later.", "当前提交较多，请稍后再试。")
                  : tr(language, "Something went wrong. Please check your connection and try again.", "提交失败，请检查网络连接后重试。")}
            </p>
          )}
          <button className="interest-submit" type="submit" disabled={submitState === "submitting"}>
            <Send aria-hidden="true" /> {submitState === "submitting" ? tr(language, "Submitting…", "正在提交……") : tr(language, "Submit My Interest", "提交意向")}
          </button>
          <small>{tr(language, "No spam—just a personal reply when there’s a relevant opportunity.", "不会发送垃圾邮件，仅在有相关机会时亲自回复。")}</small>
        </form>}
      </div>
    </div>
  );
}

function SubpageNavigation({
  active,
  language,
}: {
  active: DesktopSection;
  language: Language;
}) {
  const navRef = useRef<HTMLElement>(null);
  const items = [
    { id: "overview" as const, label: "Home", labelZh: "首页" },
    ...navigation,
  ];
  useEffect(() => {
    const nav = navRef.current;
    const selected = nav?.querySelector<HTMLElement>("[aria-current='page']");
    if (nav && selected) {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      nav.scrollTo({
        left:
          selected.offsetLeft - (nav.clientWidth - selected.offsetWidth) / 2,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  }, [active]);
  return (
    <nav
      ref={navRef}
      className="subpage-nav"
      aria-label={tr(language, "Subpage navigation", "子页面导航")}
    >
      {items.map((item) => {
        const Icon = navIcons[item.id];
        const isActive = active === item.id;
        const label = language === "zh" ? item.labelZh : item.label;
        return (
          <Link
            key={item.id}
            className={isActive ? "active" : ""}
            href={language === "zh"
              ? item.id === "overview" ? "/zh-hans/" : `/zh-hans/${item.id}/`
              : item.id === "overview" ? "/" : `/${item.id}/`}
            data-tooltip={label}
            aria-current={isActive ? "page" : undefined}
            aria-label={
              isActive
                ? tr(
                    language,
                    `Current section: ${label}`,
                    `当前页面：${label}`,
                  )
                : label
            }
          >
            <Icon />
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function WindowBar({ title }: { title: string }) {
  return (
    <header className="window-bar">
      <span />
      <b>{title}</b>
      <span />
    </header>
  );
}
function ScrollHint({ language }: { language: Language }) {
  return (
    <p className="scroll-hint" aria-hidden="true">
      {tr(language, "Scroll to explore →", "横向滚动查看更多 →")}
    </p>
  );
}

function PageIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
}) {
  return (
    <header className="page-intro">
      <p className="page-pill">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}

function ProjectVisitLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  if (href.startsWith("http"))
    return (
      <a className="project-visit" href={href} target="_blank" rel="noreferrer">
        {children}
      </a>
    );
  return (
    <Link className="project-visit" href={href}>
      {children}
    </Link>
  );
}

function ExpandableImage({
  src,
  alt,
  width,
  height,
  sizes,
  unoptimized = false,
  language,
  className = "",
}: {
  src: StaticImageData | string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  unoptimized?: boolean;
  language: Language;
  className?: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        className={`expandable-image ${className}`}
        onClick={() => dialogRef.current?.showModal()}
        aria-label={tr(language, `Enlarge image: ${alt}`, `放大图片：${alt}`)}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          unoptimized={unoptimized}
        />
      </button>
      <dialog
        ref={dialogRef}
        className="image-lightbox"
        aria-label={alt}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button
          type="button"
          className="image-lightbox-close"
          onClick={() => dialogRef.current?.close()}
          aria-label={tr(language, "Close enlarged image", "关闭大图")}
        >
          <X aria-hidden="true" />
        </button>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="95vw"
          unoptimized={unoptimized}
        />
      </dialog>
    </>
  );
}

function LanguageSwitch({
  language,
  onLanguageChange,
}: {
  language: Language;
  onLanguageChange: (language: Language) => void;
}) {
  return (
    <div
      className="language-switch"
      role="group"
      aria-label={tr(language, "Language", "语言")}
    >
      <button
        type="button"
        className={language === "en" ? "active" : ""}
        aria-pressed={language === "en"}
        aria-label={tr(language, "EN – switch to English", "EN – 切换到英文")}
        onClick={() => onLanguageChange("en")}
      >
        EN
      </button>
      <button
        type="button"
        className={language === "zh" ? "active" : ""}
        aria-pressed={language === "zh"}
        aria-label={tr(language, "中文 – switch to Chinese", "中文 – 切换到中文")}
        onClick={() => onLanguageChange("zh")}
      >
        中文
      </button>
    </div>
  );
}

function Character({
  active,
  language,
}: {
  active: DesktopSection;
  language: Language;
}) {
  const [greeting, setGreeting] = useState(false);
  return (
    <button
      type="button"
      className={`desktop-character character-${active}`}
      onClick={() => setGreeting((value) => !value)}
      aria-label={tr(language, "Say hello to Yangyang", "向阳阳打招呼")}
    >
      {greeting && (
        <span className="character-greeting" role="status">
          {tr(language, "Hi!", "你好！")}
        </span>
      )}
      <Image
        src={characterPoses[active]}
        alt={tr(language, "Yangyang Cai illustrated character", "蔡阳阳的卡通形象")}
        width={393}
        height={373}
        priority
      />
    </button>
  );
}

function Overview({
  language,
}: {
  language: Language;
}) {
  const eventIsPast = useMapEventIsPast();
  const showNewBadge = !useDateIsPast(navNewBadge?.until ?? "1970-01-01");
  return (
    <div className="overview-content">
      <h1>
        <span>{tr(language, "hi!", "你好！")}</span>{" "}
        <strong>{tr(language, "i’m Yangyang Cai", "我是蔡阳阳")}</strong>
      </h1>
      <ul className="overview-roles" aria-label={tr(language, "What I do", "我在做什么")}>
        <li className="amber">{tr(language, "Senior Data Engineer", "高级数据工程师")}</li>
        <li className="cyan">{tr(language, "MAP Board Member", "MAP 董事会成员")}</li>
        <li className="mint">{tr(language, "AI Lecturer & Mentor", "AI 讲师与导师")}</li>
        <li className="pink">{tr(language, "Business Builder", "创业实践者")}</li>
      </ul>
      <div className="overview-actions">
        <button
          className="overview-interest-button"
          type="button"
          onClick={() => window.dispatchEvent(new Event("open-business-interest"))}
        >
          <Sparkles aria-hidden="true" size={16} />
          {tr(language, "Learn or build with me", "和我一起学习或共创")}
          <span aria-hidden="true">→</span>
        </button>
        <Link
          className="overview-guestbook-link"
          href={language === "zh" ? "/zh-hans/links/#guestbook" : "/links/#guestbook"}
        >
          <MessageCircle aria-hidden="true" size={16} />
          {tr(language, "Leave me a note", "去留言板给我留言")}
          <span aria-hidden="true">→</span>
        </Link>
        {eventShortcut && (
          <Link
            className="overview-event-link"
            href={`${language === "zh" ? "/zh-hans" : ""}/community/#${eventShortcut.anchor}`}
            aria-label={(() => {
              const label = eventIsPast ? eventShortcut.past : eventShortcut.upcoming;
              return language === "zh" ? `${label.labelZh}：${mapEvent.nameZh}` : `${label.label}: ${mapEvent.name}`;
            })()}
          >
            <CalendarDays aria-hidden="true" size={16} />
            {(() => {
              const label = eventIsPast ? eventShortcut.past : eventShortcut.upcoming;
              return language === "zh" ? label.labelZh : label.label;
            })()}
            <span aria-hidden="true">→</span>
          </Link>
        )}
      </div>
      <nav
        className="desktop-nav"
        aria-label={tr(language, "Portfolio sections", "作品集栏目")}
      >
        {navigation.map((item) => {
          const Icon = navIcons[item.id];
          const isNew = showNewBadge && item.id === navNewBadge?.section;
          return (
            <Link
              key={item.id}
              data-section-trigger={item.id}
              href={language === "zh" ? `/zh-hans/${item.id}/` : `/${item.id}/`}
            >
              <span className={`nav-icon ${item.tone}`} aria-hidden="true">
                <Icon size={24} />
              </span>
              {isNew && <span className="nav-new-badge" aria-hidden="true">{tr(language, "New", "上新啦")}<span className="nav-new-sparkle">✨</span></span>}
              <b>{language === "zh" ? item.labelZh : item.label}{isNew && <span className="visually-hidden">{tr(language, " (new)", "（有更新）")}</span>}</b>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function About({ language }: { language: Language }) {
  return (
    <div className="window-page about-page">
       <PageIntro
        eyebrow={tr(language, "Professional profile", "职业简介")}
        title={
          <>
            <em>{tr(language, "Data lover.", "热爱数据，")}</em> {" "}
            <strong>{tr(language, "Practical builder.", "也热衷实践。")}</strong>
          </>
        }
        description={tr(
          language,
          "Based in Melbourne, I’m a Senior Data Engineer working in renewable energy, an independent mentor and educator, and a community builder. Across data platforms, practical AI, workshops, and business building, I enjoy turning curious ideas into useful things people can genuinely use.",
          "我常驻墨尔本，是一名深耕可再生能源领域的高级数据工程师，也独立开展导师辅导与教学，并参与社区和合作项目。无论是数据平台、实用 AI、工作坊还是共同创业，我都喜欢把好奇的想法变成人们真正用得上的成果。",
        )}
      />
      <h2 className="section-heading">{tr(language, "Working style", "工作方式")}</h2>
      <div className="style-chips">
        <span>
          <Wrench size={15} />
          {tr(language, "Practical", "务实")}
        </span>
        <span>
          <Terminal size={15} />
          {tr(language, "Technical", "技术导向")}
        </span>
        <span>
          <Lightbulb size={15} />
          {tr(language, "Curious", "保持好奇")}
        </span>
      </div>
      <section className="personal-principles">
        <h3 className="principles-heading">
          {tr(language, "Principles I work by", "我的行事原则")}
        </h3>
        <div className="principles-grid">
          <article>
            <Compass />
            <strong>
              {tr(language, "Dance with data and AI", "与数据和 AI 共舞")}
            </strong>
          </article>
          <article>
            <Lightbulb />
            <strong>
              {tr(language, "Feedback is a gift", "反馈是一份礼物")}
            </strong>
          </article>
          <article>
            <Heart />
            <strong>
              {tr(
                language,
                "Knowledge grows through sharing",
                "知识因分享而成长",
              )}
            </strong>
          </article>
          <article>
            <Sparkles />
            <strong>{tr(language, "Just do it", "先行动起来")}</strong>
          </article>
        </div>
      </section>
      <section className="about-paths" aria-labelledby="about-paths-title">
        <header>
          <p className="page-pill">{tr(language, "What I do", "我正在做的事")}</p>
          <h2 className="section-heading" id="about-paths-title">{tr(language, "Different paths, one practical mindset.", "不同方向，同一种务实的行动方式。")}</h2>
        </header>
        <div className="about-paths-grid">
          <Link href={language === "zh" ? "/zh-hans/work/" : "/work/"}>
            <span className="about-path-icon work"><Archive aria-hidden="true" /></span>
            <div>
              <h4>{tr(language, "Professional work", "职业工作")}</h4>
              <p>{tr(language, "Building dependable data platforms for renewable energy and helping complex delivery become clearer and more useful.", "为可再生能源构建可靠的数据平台，让复杂的交付过程更清晰、更实用。")}</p>
            </div>
            <ExternalLink aria-hidden="true" />
          </Link>
          <Link href={language === "zh" ? "/zh-hans/business/" : "/business/"}>
            <span className="about-path-icon business"><BriefcaseBusiness aria-hidden="true" /></span>
            <div>
              <h4>{tr(language, "Business", "独立业务与合作创业")}</h4>
              <p>{tr(language, "Mentoring, teaching, practical AI services, and businesses built together with trusted partners.", "开展导师辅导、教学与实用 AI 服务，也和信任的伙伴共同建设商业项目。")}</p>
            </div>
            <ExternalLink aria-hidden="true" />
          </Link>
          <Link href={language === "zh" ? "/zh-hans/community/" : "/community/"}>
            <span className="about-path-icon community"><Network aria-hidden="true" /></span>
            <div>
              <h4>{tr(language, "Community & sharing", "社区与分享")}</h4>
              <p>{tr(language, "Creating welcoming spaces to learn practical AI, exchange ideas, and grow through shared experience.", "创造开放友好的空间，一起学习实用 AI、交流想法，并在分享中共同成长。")}</p>
            </div>
            <ExternalLink aria-hidden="true" />
          </Link>
        </div>
       </section>
       <ReadingNext language={language} />
       <LearningNext language={language} />
       <hr />
      <section className="beyond-work">
        <p className="page-pill">
          {tr(language, "Life beyond work", "工作之外的生活")}
        </p>
        <h3>
          {tr(language, "Enjoying life is the key.", "享受生活，才是关键。")}
        </h3>
        <p>
          {tr(
            language,
            "For me, a good life leaves room for curiosity, imagination, and the occasional unexpected side quest.",
            "对我来说，美好的生活要为好奇心、想象力和偶尔出现的意外支线任务留出空间。",
          )}
        </p>
        <div className="beyond-grid">
          <article>
            <span className="interest-icon game">
              <Gamepad2 />
            </span>
            <b>{tr(language, "Video games", "电子游戏")}</b>
            <small>
              {tr(
                language,
                "Co-op adventures, imaginative worlds, and the joy of solving problems together.",
                "合作冒险、充满想象力的世界，以及一起解决问题的乐趣。",
              )}
            </small>
          </article>
          <article>
            <span className="interest-icon books">
              <BookOpen />
            </span>
            <b>{tr(language, "Books & reading", "书籍与阅读")}</b>
            <small>
              {tr(
                language,
                "Fantasy, fresh perspectives, and ideas that stay with me beyond the final page.",
                "奇幻故事、新鲜视角，以及读完后依然留在心里的想法。",
              )}
            </small>
          </article>
          <article>
            <span className="interest-icon explore">
              <Sparkles />
            </span>
            <b>{tr(language, "New experiences", "新鲜体验")}</b>
            <small>
              {tr(
                language,
                "New crafts, unfamiliar places, and saying yes to small adventures.",
                "新手艺、陌生的地方，以及欣然接受每一次小冒险。",
              )}
            </small>
          </article>
          <article>
            <span className="interest-icon animation">
              <Tv />
            </span>
            <b>{tr(language, "Animation & donghua", "动画与国漫")}</b>
            <small>
              {tr(
                language,
                "Chinese animation is a favourite, especially A Record of a Mortal’s Journey to Immortality.",
                "我很喜欢中国动画，尤其是《凡人修仙传》。",
              )}
            </small>
          </article>
        </div>
      </section>
    </div>
  );
}

function Work({ language }: { language: Language }) {
  const ProjectIcons = [BriefcaseBusiness];
  const ProjectPreviews: (StaticImageData | null)[] = [null];
  return (
    <div className="window-page work-page">
      <PageIntro
        eyebrow={tr(language, "Professional Work", "职业工作")}
        title={tr(
          language,
          "Engineering work. Practical impact.",
          "以工程能力，创造实际价值。",
        )}
        description={tr(
          language,
          "My professional journey across data engineering, renewable energy, collaborative delivery, and real-world technology products.",
          "记录我在数据工程、可再生能源、跨团队交付与实际技术产品中的职业经历。",
        )}
      />
      <h2 className="section-heading">{tr(language, "Data engineering and cloud data platforms", "数据工程与云数据平台")}</h2>
      <div className="project-grid">
        {projects.map((project, index) => {
          const Icon = ProjectIcons[index];
          const title = language === "zh" ? project.titleZh : project.title;
          const tags =
            language === "zh" ? (project.tagsZh ?? project.tags) : project.tags;
          const preview = ProjectPreviews[index];
          return (
            <article key={project.title}>
              <div className={`project-icon ${project.tone}`}>
                <Icon aria-hidden="true" />
              </div>
              <ExternalLink
                className={`card-link ${project.href ? "" : "muted-link"}`}
                aria-hidden="true"
                size={17}
              />
              <h3>{title}</h3>
              <p>
                {language === "zh"
                  ? project.descriptionZh
                  : project.description}
              </p>
              {index === 0 && (
                <div className="work-achievement-list" aria-label={tr(language, "Professional recognition", "职业荣誉")}>
                  <div className="cute-achievement agl-achievement">
                    <span><Star aria-hidden="true" /></span>
                    <div>
                      <strong>FY21 Top Learners</strong>
                      <small>AGL</small>
                    </div>
                    <Sparkles aria-hidden="true" />
                  </div>
                  <div className="cute-achievement monthly-achievement">
                    <span><Star aria-hidden="true" /></span>
                    <div>
                      <strong>Monthly Awesomeness</strong>
                      <small>Shell Energy · May 2023</small>
                    </div>
                    <Sparkles aria-hidden="true" />
                  </div>
                  <div className="cute-achievement work-achievement">
                    <span><Star aria-hidden="true" /></span>
                    <div>
                      <strong>Best of 2024</strong>
                      <small>Shell Energy</small>
                    </div>
                    <Sparkles aria-hidden="true" />
                  </div>
                </div>
              )}
              {preview && (
                <div className="project-preview">
                  <ExpandableImage
                    src={preview}
                    alt={
                      index === 2
                        ? tr(
                            language,
                            "Preview of the self-designed 12-session (18-hour) AI-Data Engineering Bootcamp lifecycle",
                            "自主设计、共 12 节（18 小时）的 AI 数据工程训练营生命周期预览图",
                          )
                        : tr(
                            language,
                            "Preview of the Home Essentials online store",
                            "Home Essentials 在线商店预览图",
                          )
                    }
                    width={preview.width}
                    height={preview.height}
                    sizes="(max-width: 760px) 90vw, 520px"
                    language={language}
                    className="project-preview-expand"
                  />
                </div>
              )}
              {project.href && (
                <ProjectVisitLink href={project.href}>
                  {language === "zh"
                    ? (project.linkLabelZh ?? title)
                    : (project.linkLabel ?? `Visit ${project.title}`)}{" "}
                  <ExternalLink aria-hidden="true" size={14} />
                </ProjectVisitLink>
              )}
              {project.secondaryHref && (
                <ProjectVisitLink href={project.secondaryHref}>
                  {language === "zh"
                    ? (project.secondaryLinkLabelZh ?? title)
                    : (project.secondaryLinkLabel ?? `Visit ${project.title}`)}{" "}
                  <ExternalLink aria-hidden="true" size={14} />
                </ProjectVisitLink>
              )}
              <div>
                {tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
      <section className="work-knowledge-sharing" aria-labelledby="lunch-learn-title">
        <span className="work-sharing-icon"><Presentation aria-hidden="true" /></span>
        <div>
          <p className="page-pill">{tr(language, "Knowledge sharing at work", "公司内部知识分享")}</p>
          <h2 className="section-heading" id="lunch-learn-title">Lunch &amp; Learn</h2>
          <p>{tr(language, "I host and contribute to internal Lunch & Learn sessions, sharing practical knowledge and helping useful ideas travel across teams.", "我在公司内部主持并参与 Lunch & Learn 分享，通过交流实践经验，促进知识和有价值的想法在不同团队之间流动。")}</p>
          <div className="venture-tags">
            <span>{tr(language, "Lunch & Learn Host", "Lunch & Learn 主持人")}</span>
            <span>{tr(language, "Internal Knowledge Sharing", "内部知识分享")}</span>
            <span>{tr(language, "Cross-team Collaboration", "跨团队协作")}</span>
          </div>
        </div>
      </section>
       <OmdenaExperience language={language} />
     </div>
  );
}

// plain: shown as-is (not click-to-enlarge), e.g. the AuraFlow wordmark from /public.
const ventureImages: Record<string, { src: StaticImageData; alt: string; altZh: string; logo?: boolean; className?: string } | { plain: true; src: string; width: number; height: number; alt: string; altZh: string; className: string }> = {
  "home-essentials": { src: homeEssentialsImage, alt: "Home Essentials online store", altZh: "Home Essentials 在线商店" },
  "ren-jun": { src: renJunLogo, alt: "Ren Jun Jewellery logo", altZh: "仁君珠宝标志", logo: true },
  auraflow: { plain: true, src: "/assets/auraflow-logo.svg", width: 720, height: 250, alt: "AuraFlow temporary logo", altZh: "AuraFlow 临时标志", className: "venture-placeholder-preview auraflow-preview" },
  ouden: { src: oudenTagImage, alt: "OUDEN gift tag: Sink into stillness", altZh: "OUDEN 品牌吊牌：Sink into stillness", className: "ouden-preview" },
};

function ventureById(id: string) {
  const venture = ventures.find((item) => item.id === id);
  if (!venture) throw new Error(`Unknown venture: ${id}`);
  return venture;
}

// wide: spans the whole grid row, image beside the copy (stacks on phones).
function CollaborativeVentureCard({ venture, language, wide = false }: { venture: Venture; language: Language; wide?: boolean }) {
  const title = language === "zh" ? venture.titleZh : venture.title;
  const tags = language === "zh" ? venture.tagsZh : venture.tags;
  const image = ventureImages[venture.id];
  return (
    <article className={`venture-card-${venture.id} ${venture.cardClass ?? ""} ${wide ? "venture-wide" : ""}`}>
      {image && "plain" in image ? (
        <div className={`venture-preview ${image.className}`}>
          <Image src={image.src} alt={language === "zh" ? image.altZh : image.alt} width={image.width} height={image.height} sizes="(max-width: 760px) 90vw, 480px" />
        </div>
      ) : image ? (
        <div className={`venture-preview ${image.logo ? "venture-logo" : ""} ${image.className ?? ""}`}>
          <ExpandableImage
            src={image.src}
            alt={language === "zh" ? image.altZh : image.alt}
            width={image.src.width}
            height={image.src.height}
            sizes="(max-width: 760px) 90vw, 480px"
            language={language}
            className="venture-expandable-image"
          />
        </div>
      ) : (
        // No logo yet: a name tile stands in until one is ready.
        <div className="venture-preview venture-placeholder-preview venture-name-preview" aria-hidden="true">
          <strong>{venture.titleZh}</strong>
          <span>{venture.title}</span>
        </div>
      )}
      <div className="venture-copy">
        <p className="venture-role">{language === "zh" ? venture.roleZh : venture.role}</p>
        <h4>{title}</h4>
        <p>{language === "zh" ? venture.descriptionZh : venture.description}</p>
        {venture.stage === "launched" && (
          <div className="venture-status-pill venture-status-positive">
            <Rocket aria-hidden="true" />
            {tr(language, "Project launched", "项目已启动")}
          </div>
        )}
        {venture.quotes?.map((quote, quoteIndex) => (
          <blockquote key={quote.text} className={`venture-testimonial ${quoteIndex > 0 ? "venture-testimonial-secondary" : ""}`}>
            <span>{language === "zh" ? quote.labelZh : quote.label}</span>
            <p>“{language === "zh" ? quote.textZh : quote.text}”</p>
          </blockquote>
        ))}
        {venture.href && <ProjectVisitLink href={venture.href}>{language === "zh" ? venture.linkLabelZh : venture.linkLabel} <ExternalLink aria-hidden="true" size={14} /></ProjectVisitLink>}
        {venture.secondaryHref && <ProjectVisitLink href={venture.secondaryHref}>{language === "zh" ? venture.secondaryLinkLabelZh : venture.secondaryLinkLabel} <ExternalLink aria-hidden="true" size={14} /></ProjectVisitLink>}
        {venture.id === "home-essentials" && (
          <div className="venture-tiktok-preview">
            <div className="venture-tiktok-copy">
              <span>TikTok</span>
              <p>{tr(language, "Scan the QR code or click to enlarge", "扫描二维码，或点击查看大图")}</p>
            </div>
            <ExpandableImage
              src={homeEssentialsTikTokImage}
              alt={tr(language, "Home Essentials TikTok QR code", "Home Essentials TikTok 二维码")}
              width={homeEssentialsTikTokImage.width}
              height={homeEssentialsTikTokImage.height}
              sizes="72px"
              language={language}
              className="venture-tiktok-image"
            />
          </div>
        )}
        <div className="venture-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </div>
    </article>
  );
}

// Anchors inside the Individual view (also listed in public/llms.txt).
const SERVICES_VIEW_ANCHORS = ["mentoring", "bootcamp", "workshops", "business-view-practice"];

function Business({ language }: { language: Language }) {
  const [view, setView] = useState<"business" | "services">("business");
  const views = [
    { id: "business", label: tr(language, "Business", "合作创业"), controls: "business-view-collaborative" },
    { id: "services", label: tr(language, "Individual", "个人服务"), controls: "business-view-practice" },
  ] as const;
  // Deep links such as /business/#bootcamp open the Individual view. Layout effect: the view is
  // switched before paint, so the window's own deep-link scroll finds the section visible.
  useLayoutEffect(() => {
    const showServicesForHash = () => {
      if (!SERVICES_VIEW_ANCHORS.includes(window.location.hash.slice(1))) return false;
      setView("services");
      return true;
    };
    showServicesForHash();
    const onHashChange = () => {
      if (!showServicesForHash()) return;
      requestAnimationFrame(() => {
        document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: "start" });
      });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
  return (
    <div className="window-page ventures-page">
      <PageIntro
        eyebrow={tr(language, "Business", "独立业务与合作创业")}
        title={tr(language, "Independent services. Collaborative businesses.", "独立经营，也与伙伴共同建设。")}
         description={tr(language, "My independent professional services alongside businesses I help build and operate with friends and partners.", "这里展示我的独立专业服务，以及与朋友和伙伴共同建设、参与经营的商业项目。")}
       />
       <BusinessInterestSection language={language} />
       <div className="business-view-switch" role="group" aria-label={tr(language, "Choose a view", "选择查看内容")}>
        {views.map((item) => (
          <button
            type="button"
            key={item.id}
            aria-pressed={view === item.id}
            aria-controls={item.controls}
            onClick={() => setView(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
       <section id="business-view-collaborative" className="collaborative-section" aria-labelledby="collaborative-title" hidden={view !== "business"}>
        <header className="ventures-heading">
          <span>{tr(language, "Collaborative Businesses", "合作创业项目")}</span>
          <h2 className="section-heading" id="collaborative-title">{tr(language, "Businesses built together.", "与伙伴一起建设的项目。")}</h2>
          <div className="practice-impact-badges business-summary-badges" aria-label={tr(language, "Business projects at a glance", "项目概览")}>
            <span><BriefcaseBusiness aria-hidden="true" /><b>{ventures.length}</b><em>{tr(language, "Projects", "个项目")}<small>{tr(language, `+${businessOpportunities} opportunities`, `另有 ${businessOpportunities} 个潜在合作机会`)}</small></em></span>
            <span><Rocket aria-hidden="true" /><b>{ventures.filter((item) => item.stage === "launched").length}</b>{tr(language, "Launched", "个已启动")}</span>
            <span><Clock3 aria-hidden="true" /><b>{ventures.filter((item) => item.stage === "in-progress").length}</b>{tr(language, "In progress", "个筹建中")}</span>
          </div>
        </header>
        <div className="venture-family-group">
          <div className="venture-grid">
            <CollaborativeVentureCard venture={ventureById("home-essentials")} language={language} />
            <CollaborativeVentureCard venture={ventureById("auraflow")} language={language} />
            <CollaborativeVentureCard venture={ventureById("ouden")} language={language} wide />
          </div>
        </div>
        <div className="venture-other-group">
          <header className="venture-group-heading compact">
            <span>{tr(language, "Startup Projects", "创业项目")}</span>
          </header>
          <div className="venture-grid">
            <CollaborativeVentureCard venture={ventureById("ren-jun")} language={language} />
            <CollaborativeVentureCard venture={ventureById("aoma")} language={language} />
          </div>
        </div>
      </section>
       <section id="business-view-practice" className="practice-section" aria-labelledby="practice-title" hidden={view !== "services"}>
        <header className="ventures-heading">
          <span>{tr(language, "Independent Practice", "独立专业服务")}</span>
          <h2 className="section-heading" id="practice-title">{tr(language, "Mentoring · Teaching · Practical AI", "辅导 · 教学 · 实用 AI")}</h2>
          <div className="practice-impact-badges practice-summary-badges" aria-label={tr(language, "Teaching at a glance", "教学概览")}>
            <span><GraduationCap aria-hidden="true" /><b>{practiceStats.bootcampCohorts}</b><em>{tr(language, "Bootcamp cohorts", "期训练营")}<small>{tr(language, `+${practiceStats.bootcampUpcoming} upcoming`, `+${practiceStats.bootcampUpcoming} 期筹备中`)}</small></em></span>
            <span><CalendarDays aria-hidden="true" /><b>{practiceStats.workshopSessions}</b><em>{tr(language, "Workshops", "场工作坊")}<small>{tr(language, "More to come", "更多即将推出")}</small></em></span>
          </div>
        </header>
        <div className="venture-grid practice-grid">
          {independentPractice.map((practice, index) => {
            const title = language === "zh" ? practice.titleZh : practice.title;
            const tags = language === "zh" ? practice.tagsZh : practice.tags;
            if (index === 0) {
              return (
                <article key={practice.title} id="mentoring" className="practice-no-image mentoring-service-card">
                  <span className="work-sharing-icon"><GraduationCap aria-hidden="true" /></span>
                  <div className="mentoring-service-content">
                    <p className="venture-role">{language === "zh" ? practice.roleZh : practice.role}</p>
                    <h3>{title}</h3>
                    <p>{language === "zh" ? practice.descriptionZh : practice.description}</p>
                    <ProjectVisitLink href={practice.href}>{language === "zh" ? practice.linkLabelZh : practice.linkLabel} <ExternalLink aria-hidden="true" size={14} /></ProjectVisitLink>
                    <div className="venture-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </div>
                </article>
              );
            }
            return (
              <article key={practice.title} id={index === 1 ? "bootcamp" : "workshops"}>
                <div className={`venture-preview practice-preview ${index === 1 ? "bootcamp-preview" : "workshop-preview"}`}>
                  <ExpandableImage
                    src={index === 1 ? bootcampLifecycleImage : workshopFeedbackImage}
                    alt={index === 1 ? tr(language, "AI Data Engineering Bootcamp lifecycle", "AI 数据工程训练营生命周期") : tr(language, "Practical AI workshop participant feedback", "实用 AI 工作坊参与者反馈")}
                    width={(index === 1 ? bootcampLifecycleImage : workshopFeedbackImage).width}
                    height={(index === 1 ? bootcampLifecycleImage : workshopFeedbackImage).height}
                    sizes="(max-width: 760px) 90vw, 420px"
                    language={language}
                    className="venture-expandable-image"
                  />
                </div>
                <div className="venture-copy">
                  <p className="venture-role">{language === "zh" ? practice.roleZh : practice.role}</p>
                  <h3>{title}</h3>
                  <p>{language === "zh" ? practice.descriptionZh : practice.description}</p>
                  {index === 1 && (
                    <div className="practice-impact-badges" aria-label={tr(language, "Bootcamp delivery highlights", "训练营成果")}>
                      <span><GraduationCap aria-hidden="true" /><b>{practiceStats.bootcampCohorts}</b>{tr(language, "Cohorts", "期训练营")}</span>
                    </div>
                  )}
                  {index === 2 && (
                    <div className="practice-impact-badges" aria-label={tr(language, "Workshop delivery highlights", "工作坊成果")}>
                      <span><CalendarDays aria-hidden="true" /><b>{practiceStats.workshopSessions}</b>{tr(language, "Sessions", "场")}</span>
                      <span><Users aria-hidden="true" /><b>{practiceStats.workshopParticipants}</b>{tr(language, "Participants", "位参与者")}</span>
                      <span className="rating"><Star aria-hidden="true" /><b>{practiceStats.workshopRating}</b>{tr(language, "Rating", "评分")}</span>
                    </div>
                  )}
                  <ProjectVisitLink href={practice.href}>{language === "zh" ? practice.linkLabelZh : practice.linkLabel} <ExternalLink aria-hidden="true" size={14} /></ProjectVisitLink>
                  <div className="venture-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="business-faq" aria-labelledby="business-faq-partnership-title" hidden={view !== "business"}>
        <p className="page-pill">FAQ</p>
        <h2 className="section-heading" id="business-faq-partnership-title">{tr(language, "Building businesses together", "一起建设商业项目")}</h2>
        <div>
          {businessFaq.map((item) => (
            <details key={item.q}><summary>{tr(language, item.q, item.qZh)}</summary><p>{tr(language, item.a, item.aZh)}</p></details>
          ))}
        </div>
      </section>
      <section className="business-faq" aria-labelledby="business-faq-title" hidden={view !== "services"}>
        <p className="page-pill">FAQ</p>
        <h2 className="section-heading" id="business-faq-title">{tr(language, "Practical AI learning and collaboration", "实用 AI 学习与合作")}</h2>
        <div>
          <details><summary>{tr(language, "Who are the practical AI workshops for?", "实用 AI 工作坊适合谁？")}</summary><p>{tr(language, "They are designed for professionals and curious learners who want to turn everyday information or an idea into a useful working solution through guided, hands-on practice.", "适合希望通过引导式实践，把日常信息或想法转化为可用解决方案的职场人士与学习者。")}</p></details>
          <details><summary>{tr(language, "What do participants build?", "参与者会构建什么？")}</summary><p>{tr(language, "The outcome depends on the session. Existing workshops have focused on practical AI workflows and personal knowledge agents, with an emphasis on something participants can continue using afterwards.", "成果会因活动主题而异。现有工作坊主要围绕实用 AI 工作流与个人知识智能体，并强调参与者在活动结束后仍能继续使用。")}</p></details>
          <details><summary>{tr(language, "What does the AI-Data Engineering Bootcamp cover?", "AI 数据工程训练营涵盖哪些内容？")}</summary><p>{tr(language, "The self-designed 12-session bootcamp uses a public dataset to explore the end-to-end data engineering lifecycle, dependable delivery, Databricks AI, Power BI MCP, and practical AI support.", "这套自主设计的 12 节训练营使用公开数据集，探索端到端数据工程生命周期、可靠交付、Databricks AI、Power BI MCP 与实用 AI 支持。")}</p></details>
          <details><summary>{tr(language, "How can I discuss mentoring or a collaboration?", "如何沟通导师辅导或合作？")}</summary><p>{tr(language, "Use the interest form on this page or contact Yangyang through LinkedIn or email. Share the outcome you are looking for so the next conversation can stay practical and focused.", "可以使用本页的意向登记表，或通过 LinkedIn 和电子邮件联系阳阳。请说明希望实现的结果，以便后续沟通更务实、更聚焦。")}</p></details>
        </div>
      </section>
    </div>
  );
}

function BusinessInterestSection({ language }: { language: Language }) {
  const services = [
    {
      icon: GraduationCap,
      title: tr(language, "Mentoring & interview guidance", "导师辅导与面试指导"),
      description: tr(language, "One-to-one support for clearer learning and confident interviews.", "通过一对一支持，让学习方向更清晰、面试准备更有信心。"),
    },
    {
      icon: Database,
      title: tr(language, "AI data engineering bootcamp", "AI 数据工程训练营"),
      description: tr(language, "Structured, hands-on learning across the data engineering lifecycle.", "围绕数据工程完整生命周期开展系统化实践学习。"),
    },
     {
       icon: Presentation,
       title: tr(language, "Practical AI workshops", "实用 AI 工作坊"),
       description: tr(language, "Small-group workshops that turn useful ideas into working solutions.", "通过小组实践，把有价值的想法转化为可运行的解决方案。"),
     },
     {
       icon: Users,
       title: tr(language, "Build something together", "一起合作做项目"),
       description: tr(language, "Explore a practical idea, a business to build together, or thoughtful collaboration.", "一起探索实用想法、合作项目或共同创业的可能性。"),
     },
  ];

  return (
    <section className="business-interest-section" aria-labelledby="business-interest-title">
      <div className="business-interest-heading">
         <span><Sparkles aria-hidden="true" />{tr(language, "Learn or build together", "一起学习或共创")}</span>
         <h2 id="business-interest-title">{tr(language, "Register your interest", "登记您的兴趣")}</h2>
         <p>{tr(language, "Whether you’re looking for support, a learning experience, or a partner for a practical idea, tell me what you have in mind.", "无论您想获得专业支持、参加学习活动，还是寻找伙伴一起做项目，都可以告诉我您的想法。")}</p>
      </div>
      <div className="business-interest-options">
        {services.map(({ icon: Icon, title, description }) => (
          <article key={title}>
            <Icon aria-hidden="true" />
            <div><h3>{title}</h3><p>{description}</p></div>
          </article>
        ))}
      </div>
      <button
        type="button"
        className="business-interest-cta"
        onClick={() => window.dispatchEvent(new Event("open-business-interest"))}
      >
        <Send aria-hidden="true" />
        {tr(language, "Register my interest", "登记我的兴趣")}
      </button>
    </section>
  );
}

function ReadingNext({ language }: { language: Language }) {
  const topics = [
    tr(language, "Customer discovery", "客户洞察"),
    tr(language, "AI delivery", "AI 交付"),
    tr(language, "Value creation", "价值创造"),
  ];
  return (
    <section className="learning-roadmap reading-next-section">
      <header>
        <p className="page-pill">
          {tr(language, "Reading next", "下一步阅读")}
        </p>
        <h3>{tr(language, "Ideas Worth Studying", "值得深入学习的理念")}</h3>
        <p>
          {tr(
            language,
            "Professional books and guides I am working through to strengthen practical engineering and delivery skills.",
            "通过专业书籍与指南，持续提升实用工程能力与交付能力。",
          )}
        </p>
      </header>
      <div className="learning-grid reading-next-grid">
        <article className="learning-card blue">
          <span className="learning-card-icon">
            <BookOpen aria-hidden="true" />
          </span>
          <p className="learning-card-label">
            {tr(language, "Professional reading", "专业阅读")}
          </p>
          <h4>The Guidance Book of Forward Deployed Engineer</h4>
          <p>
            {tr(
              language,
              "Study how Forward Deployed Engineers turn AI capability into customer value, from finding the right problem to delivering repeatable solutions.",
              "学习前线部署工程师如何将 AI 能力转化为客户价值，从找对问题到交付可重复使用的解决方案。",
            )}
          </p>
          <div>
            {topics.map((topic) => (
              <span key={topic}>{topic}</span>
            ))}
          </div>
          <a
            href="https://github.com/xdash/FDE-the-Guidance-Book-of-Forward-Deployed-Engineer/"
            target="_blank"
            rel="noreferrer"
          >
            {tr(language, "Read on GitHub", "在 GitHub 阅读")}
            <ExternalLink size={14} />
          </a>
        </article>
      </div>
    </section>
  );
}

function ToolsAndSkills({ language }: { language: Language }) {
  const tools = [
    {
      title: "Apache Doris",
      label: tr(language, "Real-time analytics database", "实时分析数据库"),
      description: tr(
        language,
        "An open-source, real-time analytics database on an MPP architecture that runs OLAP queries, lakehouse analytics and hybrid search at petabyte scale on a single engine.",
        "开源实时分析数据库，基于 MPP 架构，用一个引擎即可在 PB 级数据上运行 OLAP 查询、湖仓分析和混合检索。",
      ),
      topics: [
        "OLAP",
        "Lakehouse",
        tr(language, "Hybrid search", "混合检索"),
      ],
      href: "https://doris.apache.org/",
      linkLabel: tr(language, "Explore Apache Doris", "了解 Apache Doris"),
      watchHref: null,
      watchLabel: null,
      icon: Zap,
      tone: "blue",
    },
    {
      title: "UI/UX Pro Max",
      label: tr(language, "Design intelligence skill", "设计智能技能"),
      description: tr(
        language,
        "A searchable design-intelligence skill I use to shape design systems, responsive interfaces, accessibility, colour, typography, and implementation decisions.",
        "一个可搜索的设计智能技能，用于指导设计系统、响应式界面、无障碍、色彩、字体与实现决策。",
      ),
      topics: [
        tr(language, "Design systems", "设计系统"),
        tr(language, "Accessibility", "无障碍"),
        tr(language, "Responsive UI", "响应式界面"),
      ],
      href: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill",
      linkLabel: tr(language, "Explore the skill", "了解该技能"),
      watchHref: null,
      watchLabel: null,
      icon: Sparkles,
      tone: "green",
    },
    {
      title: "baoyu-design",
      label: tr(language, "Local design agent skills", "本地设计智能体技能"),
      description: tr(
        language,
        "A set of agent skills that brings a Claude Design-style workflow to local coding agents, with editors for canvases, slide decks, dashboards, and design systems.",
        "一组智能体技能，把类 Claude Design 的工作流带到本地编程智能体中，提供画布、幻灯片、数据看板与设计系统编辑器。",
      ),
      topics: [
        tr(language, "Slide decks", "幻灯片"),
        tr(language, "Dashboards", "数据看板"),
        tr(language, "Design systems", "设计系统"),
      ],
      href: "https://github.com/JimLiu/baoyu-design",
      linkLabel: tr(language, "Explore baoyu-design", "了解 baoyu-design"),
      watchHref: null,
      watchLabel: null,
      icon: Presentation,
      tone: "blue",
    },
    {
      title: "Skills For Real Engineers",
      label: tr(language, "Engineering agent skills", "工程智能体技能"),
      description: tr(
        language,
        "Matt Pocock’s small, composable agent skills for real engineering work rather than vibe coding, covering specs, TDD, debugging, code review, and handoffs.",
        "Matt Pocock 整理的一组小而可组合的智能体技能，面向真实工程实践而非随性编码，涵盖需求规格、TDD、调试、代码评审与工作交接。",
      ),
      topics: [
        "TDD",
        tr(language, "Code review", "代码评审"),
        tr(language, "Specs & tickets", "需求与任务拆分"),
      ],
      href: "https://github.com/mattpocock/skills",
      linkLabel: tr(language, "Explore the skills", "了解这些技能"),
      watchHref: null,
      watchLabel: null,
      icon: Terminal,
      tone: "orange",
    },
    {
      title: "Agent Skills by mblode",
      label: tr(language, "Quality agent skills", "质量把关智能体技能"),
      description: tr(
        language,
        "Matthew Blode’s open-source agent skills that help AI coding agents ship polished, production-quality work instead of AI slop.",
        "Matthew Blode 的开源智能体技能集，帮助 AI 编程助手交付精致、可上线的成果，而不是粗糙的 AI 产出。",
      ),
      topics: [
        tr(language, "Code quality", "代码质量"),
        tr(language, "UI polish", "界面打磨"),
        tr(language, "Skill authoring", "技能编写"),
      ],
      href: "https://github.com/mblode/agent-skills",
      linkLabel: tr(language, "Explore the skills", "了解这些技能"),
      watchHref: null,
      watchLabel: null,
      icon: Wrench,
      tone: "blue",
    },
    {
      title: "FAT Agent",
      label: tr(language, "Website audit plugin", "网站审查插件"),
      description: tr(
        language,
        "A free, open-source Claude Code plugin that audits a live website for SEO, security, accessibility and speed, then helps fix what it finds.",
        "免费开源的 Claude Code 插件，可审查线上网站的 SEO、安全、无障碍与速度，并协助修复发现的问题。",
      ),
      topics: [
        "SEO",
        tr(language, "Security", "安全"),
        tr(language, "Accessibility", "无障碍"),
      ],
      href: "https://github.com/spruikco/fat-agent-skill",
      linkLabel: tr(language, "Explore FAT Agent", "了解 FAT Agent"),
      watchHref: null,
      watchLabel: null,
      icon: Bug,
      tone: "green",
    },
    {
      title: "Auto Ontology · NVIDIA",
      label: tr(language, "Agentic analytics context layer", "智能分析语义上下文层"),
      description: tr(
        language,
        "NVIDIA’s open-source framework that builds an ontology from enterprise metadata, so agents get trusted business definitions for text-to-SQL, with validation, provenance and MCP access.",
        "NVIDIA 开源框架：从企业元数据构建本体，为智能体的 text-to-SQL 提供可信的业务定义，并支持校验、溯源与 MCP 接入。",
      ),
      topics: [
        tr(language, "Ontology", "本体"),
        "Text-to-SQL",
        "MCP",
      ],
      href: "https://github.com/NVIDIA/auto-ontology",
      linkLabel: tr(language, "Explore Auto Ontology", "了解 Auto Ontology"),
      watchHref: null,
      watchLabel: null,
      icon: Database,
      tone: "orange",
    },
    {
      title: "OpenMontage",
      label: tr(language, "Creative production tool", "创意制作工具"),
      description: tr(
        language,
        "An open-source agentic video-production system I am exploring for research, scripting, asset generation, editing, subtitles, and final composition.",
        "一个正在探索的开源智能体视频制作系统，涵盖调研、脚本、素材生成、剪辑、字幕与最终合成。",
      ),
      topics: [
        tr(language, "Agentic video", "智能体视频"),
        tr(language, "Media pipelines", "媒体工作流"),
        "Remotion",
      ],
      href: "https://github.com/calesthio/OpenMontage",
      linkLabel: tr(language, "Explore OpenMontage", "了解 OpenMontage"),
      watchHref: null,
      watchLabel: null,
      icon: Tv,
      tone: "purple",
    },
    {
      title: "Hell Grind · Higgsfield",
      label: tr(language, "Open-source filmmaking study", "开源电影制作学习"),
      description: tr(
        language,
        "Study how a feature-length AI movie was reportedly produced by a 15-person team in 14 days using Higgsfield. The Hell Grind team is turning its production playbook into an open-source textbook, including its prompt pipelines and character-consistency frameworks. I am exploring its production approach alongside OpenMontage.",
        "研究一支 15 人团队如何据报道在 14 天内使用 Higgsfield 制作一部长篇 AI 电影。Hell Grind 团队正将制作方法整理成开源教材，分享提示词流水线与角色一致性框架；我也将其制作方法与 OpenMontage 结合学习。",
      ),
      topics: [
        tr(language, "Prompt pipelines", "提示词流水线"),
        tr(language, "Character consistency", "角色一致性"),
        tr(language, "AI film editing", "AI 电影剪辑"),
      ],
      href: "https://higgsfield.ai/@higgsfield.studio/projects/hell-grind",
      linkLabel: tr(
        language,
        "Explore the Hell Grind project",
        "查看 Hell Grind 项目",
      ),
      watchHref: null,
      watchLabel: null,
      icon: Clapperboard,
      tone: "orange",
    },
  ];
  return (
    <section className="learning-roadmap tools-skills-section">
      <header>
         <p className="page-pill">
           {tr(language, "Creative experiments", "创意实验")}
         </p>
        <h2>
          {tr(
            language,
             "Creative Systems I’m Exploring",
             "正在探索的创意系统",
          )}
        </h2>
        <p>
          {tr(
            language,
             "Design intelligence, agent skills, open-source production tools, and AI filmmaking case studies I explore for more thoughtful and expressive creative work.",
             "探索设计智能、智能体技能、开源制作工具与 AI 电影案例，让创作更有思考，也更具表现力。",
          )}
        </p>
      </header>
      <div className="learning-grid tools-skills-grid">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <article className={`learning-card ${tool.tone}`} key={tool.title}>
              <span className="learning-card-icon">
                <Icon aria-hidden="true" />
              </span>
              <p className="learning-card-label">{tool.label}</p>
              <h3>{tool.title}</h3>
              <p>{tool.description}</p>
              <div>
                {tool.topics.map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </div>
              <a href={tool.href} target="_blank" rel="noreferrer">
                {tool.linkLabel}
                <ExternalLink size={14} />
              </a>
              {tool.watchHref && (
                <a href={tool.watchHref} target="_blank" rel="noreferrer">
                  {tool.watchLabel}
                  <ExternalLink size={14} />
                </a>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function LearningNext({ language }: { language: Language }) {
  const goals = [
    {
      title: "Claude Certified Architect - Foundations",
      label: tr(language, "Certification goal", "认证目标"),
      description: tr(
        language,
        "Prepare for the CCA-F credential and deepen my ability to design reliable production systems with Claude, Claude Code, agentic patterns, tools, and MCP.",
        "准备 CCA-F 认证，并深化使用 Claude、Claude Code、智能体架构、工具与 MCP 设计可靠生产系统的能力。",
      ),
      topics: [
        tr(language, "Agentic architecture", "智能体架构"),
        tr(language, "Tools & MCP", "工具与 MCP"),
        tr(language, "Reliability", "可靠性"),
      ],
      href: "https://anthropic-partners.skilljar.com/claude-certified-architect-foundations-certification",
      linkLabel: tr(language, "View certification", "查看认证"),
      icon: GraduationCap,
      tone: "orange",
    },
    {
      title: "Claude Forward Deployed Engineer",
      label: tr(language, "Learning path", "学习路径"),
      description: tr(
        language,
        "Work through Anthropic’s new 11-course FDE path (about 9.5 hours) to learn how to take Claude from a first customer use case to a working pilot, including security and compliance.",
        "学习 Anthropic 新推出的 FDE 学习路径（11 门课，约 9.5 小时），掌握如何把 Claude 从客户的第一个用例推进到可运行的试点，涵盖安全与合规。",
      ),
      topics: [
        tr(language, "Customer deployment", "客户落地"),
        tr(language, "Pilot to production", "从试点到生产"),
        tr(language, "Security & compliance", "安全与合规"),
      ],
      href: "https://anthropic-partners.skilljar.com/path/claude-fde",
      linkLabel: tr(language, "View learning path", "查看学习路径"),
      secondaryHref: "https://academy.claude.com/courses/claude-platform-101",
      secondaryLinkLabel: tr(language, "Start free: Claude Platform 101", "免费入门：Claude Platform 101"),
      icon: GraduationCap,
      tone: "orange",
    },
    {
      title: "Databricks AI Systems",
      label: tr(language, "Platform learning", "平台学习"),
      description: tr(
        language,
        "Learn how Genie One, Genie Agents, and Genie Ontology combine enterprise data, business context, autonomous actions, and governance to create trustworthy AI systems.",
        "学习 Genie One、Genie Agents 与 Genie Ontology 如何结合企业数据、业务上下文、自主行动与治理，构建值得信赖的 AI 系统。",
      ),
      topics: [
        tr(language, "Genie agents", "Genie 智能体"),
        tr(language, "Business ontology", "业务本体"),
        tr(language, "AI governance", "AI 治理"),
      ],
      href: "https://www.databricks.com/blog/introducing-genie-one-genie-ontology-and-genie-agents",
      linkLabel: tr(language, "Explore Databricks AI", "了解 Databricks AI"),
      icon: Network,
      tone: "green",
    },
    {
      title: "Google Skills · Gemini Enterprise",
      label: tr(language, "Free learning bundle", "免费学习大礼包"),
      description: tr(
        language,
        "Work through Google Skills, a free learning library for Google Cloud and AI, then put it into practice with CX Agent Studio by building generative AI virtual agents with Gemini Enterprise.",
        "通过免费的 Google Skills 系统学习 Google Cloud 与 AI，再结合 CX Agent Studio 动手实践，用 Gemini Enterprise 构建生成式 AI 虚拟客服智能体。",
      ),
      topics: [
        tr(language, "Free courses", "免费课程"),
        "Gemini Enterprise",
        tr(language, "CX agents", "客户体验智能体"),
      ],
      href: "https://www.skills.google/",
      linkLabel: tr(language, "Start on Google Skills", "前往 Google Skills"),
      secondaryHref: "https://docs.cloud.google.com/gemini-enterprise-cx/cx-agent-studio",
      secondaryLinkLabel: tr(language, "Explore CX Agent Studio", "了解 CX Agent Studio"),
      icon: Sparkles,
      tone: "blue",
    },
    {
      title: "Pi Coding Agent",
      label: tr(language, "Agent workflows", "智能体工作流"),
      description: tr(
        language,
        "Explore a minimal, extensible agent harness and learn how to shape coding agents around real engineering workflows through extensions, skills, and context engineering.",
        "探索一个精简且可扩展的智能体框架，学习如何通过扩展、技能与上下文工程，让编码智能体适应真实的工程工作流。",
      ),
      topics: [
        tr(language, "Agent harnesses", "智能体框架"),
        tr(language, "Extensions & skills", "扩展与技能"),
        tr(language, "Context engineering", "上下文工程"),
      ],
      href: "https://pi.dev/",
      linkLabel: tr(language, "Explore Pi", "探索 Pi"),
      icon: Terminal,
      tone: "purple",
    },
    {
      title: "Salesforce Marketing Cloud Engagement",
      label: tr(language, "Platform learning", "平台学习"),
      description: tr(
        language,
        "Learn how customer data, segmentation, journeys, and automation work together to create more relevant cross-channel engagement.",
        "学习客户数据、用户分群、旅程设计与自动化如何协同，打造更相关的跨渠道客户互动。",
      ),
      topics: [
        tr(language, "Customer journeys", "客户旅程"),
        tr(language, "Data management", "数据管理"),
        tr(language, "Automation Studio", "自动化工作室"),
      ],
      href: "https://trailhead.salesforce.com/content/learn/trails/develop-for-marketing-cloud",
      linkLabel: tr(language, "Learn on Trailhead", "在 Trailhead 学习"),
      icon: Mail,
      tone: "blue",
    },
  ];
  return (
    <section className="learning-roadmap">
      <header>
        <p className="page-pill">
          {tr(language, "Learning next", "下一步学习")}
        </p>
        <h3>
          {tr(
            language,
            "Learning, Building, and Staying Curious",
            "持续学习，动手实践，保持好奇",
          )}
        </h3>
        <p>
          {tr(
            language,
            "Five directions I am exploring through certification, platforms, tools, and hands-on practice.",
            "通过认证、平台、工具与动手实践，探索五个新的方向。",
          )}
        </p>
      </header>
      <ScrollHint language={language} />
      <div
        className="learning-grid"
        role="region"
        tabIndex={0}
        aria-label={tr(
          language,
          "Scrollable learning shelf",
          "可横向滚动的学习计划",
        )}
      >
        {goals.map((goal) => {
          const Icon = goal.icon;
          return (
            <article className={`learning-card ${goal.tone}`} key={goal.title}>
              <span className="learning-card-icon">
                <Icon aria-hidden="true" />
              </span>
              <p className="learning-card-label">{goal.label}</p>
              <h4>{goal.title}</h4>
              <p>{goal.description}</p>
              <div>
                {goal.topics.map((topic) => (
                  <span key={topic}>{topic}</span>
                ))}
              </div>
              <a href={goal.href} target="_blank" rel="noreferrer">
                {goal.linkLabel}
                <ExternalLink size={14} />
              </a>
              {"secondaryHref" in goal && (
                <a href={goal.secondaryHref} target="_blank" rel="noreferrer">
                  {goal.secondaryLinkLabel}
                  <ExternalLink size={14} />
                </a>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
function OmdenaExperience({ language }: { language: Language }) {
  return (
    <section className="omdena-experience">
      <header className="omdena-heading">
        <div>
          <p className="page-pill">
            {tr(language, "Volunteer experience", "志愿者经历")}
          </p>
          <h3>Omdena</h3>
          <p>
            {tr(
              language,
              "I collaborated with global teams on four real-world AI challenges, growing from Machine Learning Engineer to Lead Machine Learning Engineer.",
              "我与全球团队协作完成了四项真实世界 AI 挑战，并从机器学习工程师成长为首席机器学习工程师。",
            )}
          </p>
        </div>
        <a href="https://www.omdena.com/" target="_blank" rel="noreferrer">
          {tr(language, "Visit Omdena", "访问 Omdena")}{" "}
          <ExternalLink size={15} />
        </a>
      </header>
      <div className="omdena-projects omdena-featured">
        <article>
          <span className="omdena-date">04.2021</span>
          <h4>NeedEnergy</h4>
          <p>
            {tr(
              language,
              "Contributed across the full data workflow, from collection and preparation to predictive modelling, an hourly ETL pipeline, and a Streamlit deployment on Heroku. I presented the final project and progressed to Lead ML Engineer.",
              "参与完整的数据工作流，从数据采集与整理，到预测建模、每小时 ETL 管道，以及在 Heroku 上部署 Streamlit 应用。我担任最终项目展示者，并成长为首席机器学习工程师。",
            )}
          </p>
          <div className="omdena-tags">
            {[
              "Python",
              "ETL",
              "Streamlit",
              "AWS",
              tr(language, "Predictive modelling", "预测建模"),
            ].map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
          <ExpandableImage
            src={needEnergyImage}
            alt={tr(
              language,
              "Omdena NeedEnergy Lead ML Engineer announcement",
              "Omdena NeedEnergy 首席机器学习工程师公告",
            )}
            width={1080}
            height={1080}
            language={language}
            className="need-energy-expand"
          />
          <div className="omdena-project-links">
            <a
              href="https://www.omdena.com/projects/clean-energy-ai"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                {tr(
                  language,
                  "Increasing clean energy access in Africa",
                  "通过 AI 提升非洲清洁能源可及性",
                )}
              </span>
              <ExternalLink size={14} />
            </a>
            <a
              href={needEnergyCertificate.src}
              target="_blank"
              rel="noreferrer"
            >
              {tr(language, "View certificate", "查看证书")}{" "}
              <ExternalLink size={14} />
            </a>
          </div>
        </article>
      </div>
      <section className="omdena-more">
        <h4>{tr(language, "More collaborations", "更多协作项目")}</h4>
        <div className="omdena-projects omdena-projects-compact">
          <article>
            <span className="omdena-date">07.2021</span>
            <h4>SkyMaps</h4>
            <p>
              {tr(
                language,
                "Annotated drone imagery and contributed to a computer-vision workflow for distinguishing weeds from crops, supporting more precise herbicide use with lower environmental impact.",
                "完成无人机影像标注，并参与区分杂草与作物的计算机视觉工作流，以支持更精准、环境影响更低的除草剂使用。",
              )}
            </p>
            <div className="omdena-tags">
              {[
                tr(language, "Computer vision", "计算机视觉"),
                tr(language, "Image annotation", "图像标注"),
                tr(language, "Drone imagery", "无人机影像"),
              ].map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="omdena-project-links">
              <a
                href="https://www.omdena.com/blog/image-segmentation-techniques-for-weed-or-crop-detection"
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  {tr(
                    language,
                    "Weed and crop detection from drone imagery",
                    "利用无人机影像识别杂草与作物",
                  )}
                </span>
                <ExternalLink size={14} />
              </a>
              <a href={skyMapsCertificate.src} target="_blank" rel="noreferrer">
                {tr(language, "View certificate", "查看证书")}{" "}
                <ExternalLink size={14} />
              </a>
            </div>
          </article>
          <article>
            <span className="omdena-date">08.2021</span>
            <h4>Digital Twins</h4>
            <p>
              {tr(
                language,
                "Co-led the knowledge task for converting labelled P&ID images and PDFs into structured data. I worked on ruler removal, symbol, line and text detection, relationship mapping, and a DagsHub deployment pipeline.",
                "共同负责将标注后的 P&ID 图像和 PDF 转化为结构化数据的知识任务，参与标尺移除、符号、线条与文字检测、关系映射，以及 DagsHub 部署管道开发。",
              )}
            </p>
            <div className="omdena-tags">
              {[
                tr(language, "Computer vision", "计算机视觉"),
                "P&ID",
                "OCR",
                "DagsHub",
              ].map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="omdena-project-links">
              <a
                href="https://www.omdena.com/projects/energy-transformation"
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  {tr(
                    language,
                    "Digital Twins for industrial facilities",
                    "工业设施数字孪生",
                  )}
                </span>
                <ExternalLink size={14} />
              </a>
              <a
                href={digitalTwinsCertificate.src}
                target="_blank"
                rel="noreferrer"
              >
                {tr(language, "View certificate", "查看证书")}{" "}
                <ExternalLink size={14} />
              </a>
            </div>
          </article>
          <article>
            <span className="omdena-date">02.2022</span>
            <h4>Brainpool</h4>
            <p>
              {tr(
                language,
                "Participated in a collaborative plant-health project exploring how drone imagery and environmental sensor data could support prediction and drought management.",
                "参与植物健康协作项目，探索如何利用无人机影像与环境传感器数据支持健康预测和干旱管理。",
              )}
            </p>
            <div className="omdena-tags">
              {[
                tr(language, "Drone imagery", "无人机影像"),
                tr(language, "Sensor data", "传感器数据"),
                tr(language, "Predictive analysis", "预测分析"),
              ].map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <div className="omdena-project-links">
              <a
                href="https://www.omdena.com/blog/data-centric-ai-water-irrigation-system"
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  {tr(
                    language,
                    "Data-centric AI for sustainable irrigation",
                    "面向可持续灌溉的数据中心型 AI",
                  )}
                </span>
                <ExternalLink size={14} />
              </a>
              <a
                href={brainpoolCertificate.src}
                target="_blank"
                rel="noreferrer"
              >
                {tr(language, "View certificate", "查看证书")}{" "}
                <ExternalLink size={14} />
              </a>
            </div>
          </article>
        </div>
      </section>
    </section>
  );
}
function Community({ language }: { language: Language }) {
  const eventIsPast = useMapEventIsPast();
  return (
    <div className="window-page community-page">
      <PageIntro
        eyebrow={tr(language, "Community", "社区")}
        title={tr(language, "Community & Connections.", "社区与连接")}
        description={tr(
          language,
          "The communities I help build and the industry events that create opportunities to learn, exchange ideas, and form meaningful professional connections.",
          "我参与建设的社区，以及帮助人们学习、交流想法并建立有意义职业联系的行业活动。",
        )}
      />
      <div className="community-layout">
        <div className="community-copy">
          <header className="community-organisation-heading">
            <p>
              {tr(
                language,
                "Melbourne-based not-for-profit organisation",
                "总部位于墨尔本的非营利组织",
              )}
            </p>
            <h2>Make AI Practical</h2>
            <small>
              {tr(
                language,
                "Board Member · Workshops · Community learning",
                "董事会成员 · 工作坊 · 社区学习",
              )}
            </small>
          </header>
          <p className="community-summary">
            {tr(
              language,
              "MAP is a Melbourne-based not-for-profit organisation registered in Victoria and a community of more than 100 people learning AI by building practical solutions and sharing what works. It is welcoming, hands-on, and focused on helping people apply AI in their everyday work.",
              "MAP 是一个总部位于墨尔本、在维多利亚州注册的非营利组织，也是一个由 100 多人组成的 AI 学习社区。成员通过构建实用解决方案和分享有效经验来学习 AI。社区开放友好、注重实践，致力于帮助人们在日常工作中应用 AI。",
            )}
          </p>
          <div className="community-values">
            <article>
              <Wrench aria-hidden="true" />
              <span>
                <b>{tr(language, "Hands-on workshops", "动手工作坊")}</b>
                <small>
                  {tr(
                    language,
                    "Build something real with AI step by step and leave with a working example, not just notes.",
                    "一步一步用 AI 构建真实成果，带走可运行的示例，而不只是笔记。",
                  )}
                </small>
              </span>
            </article>
            <article>
              <Presentation aria-hidden="true" />
              <span>
                <b>{tr(language, "Showcase demos", "成果展示")}</b>
                <small>
                  {tr(
                    language,
                    "Members share what they shipped, what did not work, and what they learned along the way.",
                    "社区成员分享已经完成的作品、遇到的问题，以及实践过程中的经验。",
                  )}
                </small>
              </span>
            </article>
            <article>
              <Network aria-hidden="true" />
              <span>
                <b>{tr(language, "MAP Connect", "MAP Connect 交流")}</b>
                <small>
                  {tr(
                    language,
                    "Small, informal conversations for exchanging useful ideas, asking questions, and meeting fellow builders.",
                    "通过轻松的小型交流，分享实用想法、提出问题，并认识更多实践者。",
                  )}
                </small>
              </span>
            </article>
          </div>
          <div className="community-actions">
            <a
              className="solid-button"
              href="https://www.makeaipractical.com.au/"
              target="_blank"
              rel="noreferrer"
            >
              <Globe2 size={17} />
              {tr(language, "Visit website", "访问官网")}
            </a>
            <a
              className="outline-button"
              href="https://www.linkedin.com/company/make-ai-practical"
              target="_blank"
              rel="noreferrer"
            >
              <LinkIcon size={17} />
              {tr(language, "LinkedIn", "领英")}
            </a>
          </div>
          <div className="community-social-images">
            <figure>
              <ExpandableImage
                src={mapXiaohongshuImage}
                alt={tr(language, "Make AI Practical Xiaohongshu", "Make AI Practical 小红书")}
                width={mapXiaohongshuImage.width}
                height={mapXiaohongshuImage.height}
                sizes="(max-width: 520px) 100vw, 220px"
                language={language}
              />
              <figcaption>{tr(language, "MAP on Xiaohongshu", "MAP 小红书")}</figcaption>
            </figure>
            <figure>
              <ExpandableImage
                src={makeAiPracticalImage}
                alt={tr(language, "Make AI Practical WeChat QR code", "Make AI Practical 微信二维码")}
                width={makeAiPracticalImage.width}
                height={makeAiPracticalImage.height}
                sizes="(max-width: 520px) 100vw, 220px"
                language={language}
              />
              <figcaption>{tr(language, "MAP on WeChat", "MAP 微信")}</figcaption>
            </figure>
          </div>
        </div>
        <section className="community-invite community-upcoming" id="next-map-event">
          <div className="upcoming-event-badge"><CalendarDays aria-hidden="true" />{eventIsPast ? tr(language, "Latest MAP event", "MAP 最近一场活动") : tr(language, "Next MAP event", "MAP 下一场活动")}</div>
          <ExpandableImage
            src={mapEventPoster}
            alt={tr(
              language,
              "Make AI Practical × Muse poster: MAP Muse Session, for Muse users only. Muse use cases: real-world usage and lessons learned. Wednesday 9 December 2026, 8–9pm Melbourne time, online discussion on Google Meet. Scan the WeChat QR code to join the MAP · Muse group",
              "Make AI Practical × Muse 海报：MAP Muse 专场，仅限 Muse 用户。Muse 使用场景分享：真实用法与踩过的坑。2026 年 12 月 9 日周三晚 8–9 点（墨尔本时间），Google Meet 线上讨论。扫码加入 MAP · Muse 实战群",
            )}
            width={mapEventPoster.width}
            height={mapEventPoster.height}
            sizes="(max-width: 900px) 100vw, 40vw"
            language={language}
            className="community-event-poster"
          />
          {!eventIsPast && mapEvent.registerUrl && (
            <a className="eventbrite-button community-upcoming-cta" href={mapEvent.registerUrl} target="_blank" rel="noreferrer">
              {tr(language, "Register on Eventbrite", "在 Eventbrite 报名")}
              <ExternalLink aria-hidden="true" size={15} />
            </a>
          )}
        </section>
        <section className="knowledge-agent-session community-knowledge-agent" aria-labelledby="community-knowledge-agent-title">
          <div className="knowledge-agent-overview">
            <p>{tr(language, "Latest completed event · AI community workshop", "最近一场已结束活动 · AI 社区工作坊")}</p>
            <h3 id="community-knowledge-agent-title">{tr(language, "Build Your Knowledge Agent", "构建你的知识智能体")}</h3>
            <strong className="knowledge-agent-cohost"><Users aria-hidden="true" size={15} />{tr(language, "Guess who co-hosted? Me!", "猜猜谁是联合主持？就是我！")}<span className="map-podcast-guest-wave" aria-hidden="true">🙌</span></strong>
            <span>{tr(language, "A practical, hands-on session by Make AI Practical", "Make AI Practical 实用型动手工作坊")}</span>
            <p className="knowledge-agent-description">
              {tr(language, "Build a working AI knowledge agent from information you already collect, and leave with a practical approach you can continue improving after the session.", "把日常收集的信息转化为可运行的 AI 知识智能体，并带走一套能够在活动后继续完善的实用方法。")}
            </p>
            <p className="community-workshop-note">
              {tr(language, "Four workshops delivered for 25 participants, with an average rating of 4.45/5.", "已开展 4 场工作坊，共有 25 位参与者，平均评分为 4.45/5。")}
            </p>
            <div className="event-facts knowledge-agent-runs">
              <span><CalendarDays /><small>{tr(language, "First run", "首场活动")}</small>{tr(language, "14 June 2026", "2026 年 6 月 14 日")}</span>
              <span><CalendarDays /><small>{tr(language, "Second run", "第二场")}</small>{tr(language, "9 August 2026", "2026 年 8 月 9 日")}</span>
              <span><CalendarDays /><small>{tr(language, "Third run", "第三场")}</small>{tr(language, "13 September 2026", "2026 年 9 月 13 日")}</span>
              <span><CalendarDays /><small>{tr(language, "Fourth run", "第四场")}</small>{tr(language, "27 September 2026", "2026 年 9 月 27 日")}</span>
            </div>
            <div className="knowledge-agent-highlights" aria-label={tr(language, "Workshop highlights", "工作坊亮点")}>
              <span><Wrench aria-hidden="true" />{tr(language, "Build as you learn", "边学边做")}</span>
              <span><Clock3 aria-hidden="true" />{tr(language, "Three-hour workshop", "三小时工作坊")}</span>
              <span><Network aria-hidden="true" />{tr(language, "Small-group setting", "小组互动学习")}</span>
            </div>
          </div>
          <ExpandableImage
            src={aiWorkshopImage}
            alt={tr(language, "Build Your Knowledge Agent workshop poster", "构建你的知识智能体工作坊海报")}
            width={aiWorkshopImage.width}
            height={aiWorkshopImage.height}
            sizes="(max-width: 760px) 92vw, 430px"
            language={language}
            className="community-knowledge-agent-poster"
          />
        </section>
        <section className="map-podcast-collection" aria-labelledby="map-podcast-collection-title">
          <header>
            <p className="page-pill">{tr(language, "Podcast collection", "播客合集")}</p>
            <h3 id="map-podcast-collection-title">MAP Connect Podcast</h3>
            <span>{tr(language, "Conversations with practical AI builders and community voices.", "与实用 AI 实践者和社区伙伴展开真实对话。")}</span>
          </header>
          <div className="map-podcast-shelf">
        <section className="map-podcast-session map-podcast-featured" aria-labelledby="map-podcast-title-03">
          <div className="map-podcast-icon">
            <Headphones aria-hidden="true" />
          </div>
          <div className="map-podcast-copy">
            <span className="map-podcast-guest-badge"><Mic aria-hidden="true" />{tr(language, "Guess who? It’s me!", "猜猜嘉宾是谁？是我！")}<span className="map-podcast-guest-wave" aria-hidden="true">👋</span></span>
            <p>{tr(language, "MAP Connect Podcast · Episode 03", "MAP Connect 播客 · 第 03 期")}</p>
            <h3 id="map-podcast-title-03">
              {tr(
                language,
                "Doing Business with AI: Opportunity Lives in Genuine Human Connection",
                "用 AI 做生意：机会，在人与人真诚的连接里",
              )}
            </h3>
            <p className="map-podcast-description">
              {tr(
                language,
                "I share a product I built that never took off, why I listen to what people are working on before talking about AI, how helping a friend with a website grew into running Home Essentials together, and how to decide when a task should go to AI.",
                "我分享了一个做出来却没推广起来的产品、认识新朋友时为什么先听别人在做什么、从帮朋友做网站到一起经营 Home Essentials，以及如何判断一件事该不该交给 AI。",
              )}
            </p>
            <div className="map-podcast-meta">
              <span><Clock3 aria-hidden="true" />{tr(language, "25 minutes", "25 分钟")}</span>
              <span><CalendarDays aria-hidden="true" />{tr(language, "Published 6 November 2026", "发布于 2026 年 11 月 6 日")}</span>
              <span><Presentation aria-hidden="true" />{tr(language, "Host Maggie · Guest Yangyang Cai", "主持 Maggie · 嘉宾 蔡阳阳")}</span>
            </div>
          </div>
          <a
            className="map-podcast-cta"
            href="https://www.xiaoyuzhoufm.com/episode/6ae58e5ac96c8942ec151319"
            target="_blank"
            rel="noreferrer"
          >
            <Headphones size={17} aria-hidden="true" />
            {tr(language, "Listen on Xiaoyuzhou", "在小宇宙收听")}
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </section>
        <section className="map-podcast-session" aria-labelledby="map-podcast-title">
          <div className="map-podcast-icon">
            <Headphones aria-hidden="true" />
          </div>
          <div className="map-podcast-copy">
            <p>{tr(language, "MAP Connect Podcast · Episode 01", "MAP Connect 播客 · 第 01 期")}</p>
            <h3 id="map-podcast-title">
              {tr(
                language,
                "AI Won’t Replace You. It Will Reprice You.",
                "AI 不会取代你，它会给你重新定价",
              )}
            </h3>
            <p className="map-podcast-description">
              {tr(
                language,
                "MAP founder Michelle reflects on moving from management back to an individual-contributor role, the four kinds of workers losing leverage, and five capabilities becoming more valuable in the AI era.",
                "MAP 创始人 Michelle 分享了从管理岗位回到一线个人贡献者的经历，并讨论在 AI 时代竞争力正在下降的四类人，以及越来越有价值的五种能力。",
              )}
            </p>
            <div className="map-podcast-meta">
              <span><Clock3 aria-hidden="true" />{tr(language, "41 minutes", "41 分钟")}</span>
              <span><CalendarDays aria-hidden="true" />{tr(language, "Published 11 September 2026", "发布于 2026 年 9 月 11 日")}</span>
              <span><Presentation aria-hidden="true" />{tr(language, "Host Maggie · Guest Michelle", "主持 Maggie · 嘉宾 Michelle")}</span>
            </div>
          </div>
          <a
            className="map-podcast-cta"
            href="https://www.xiaoyuzhoufm.com/episode/6aa35612492687f6aad81e19?s=eyJ1IjogIjYyOGEyMTBhZWRjZTY3MTA0YWNkOGY3MCJ9"
            target="_blank"
            rel="noreferrer"
          >
            <Headphones size={17} aria-hidden="true" />
            {tr(language, "Listen on Xiaoyuzhou", "在小宇宙收听")}
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </section>
        <section className="map-podcast-session" aria-labelledby="map-podcast-title-02">
          <div className="map-podcast-icon">
            <Headphones aria-hidden="true" />
          </div>
          <div className="map-podcast-copy">
            <p>{tr(language, "MAP Connect Podcast · Episode 02", "MAP Connect 播客 · 第 02 期")}</p>
            <h3 id="map-podcast-title-02">
              {tr(
                language,
                "Build Your Own AI System — You Can Do It Too",
                "打造专属自己的 AI 系统，你也可以",
              )}
            </h3>
            <p className="map-podcast-description">
              {tr(
                language,
                "Full-stack engineer Sarah Wang shares three AI tools born from everyday problems, how to decide whether a personal tool can help others, and practical advice for people starting without a technical background.",
                "全栈工程师 Sarah Wang 分享三个源于日常痛点的 AI 工具，如何判断个人工具能否帮助更多人，以及给非技术背景初学者的实用建议。",
              )}
            </p>
            <div className="map-podcast-meta">
              <span><Clock3 aria-hidden="true" />{tr(language, "28 minutes", "28 分钟")}</span>
              <span><CalendarDays aria-hidden="true" />{tr(language, "Published 4 October 2026", "发布于 2026 年 10 月 4 日")}</span>
              <span><Presentation aria-hidden="true" />{tr(language, "Host Maggie · Guest Sarah Wang", "主持 Maggie · 嘉宾 Sarah Wang")}</span>
            </div>
          </div>
          <a
            className="map-podcast-cta"
            href="https://www.xiaoyuzhoufm.com/episode/6ac19d5d195d838e2aed0d2f?s=eyJ1IjogIjY4NTEyNjZkZDFkMzUwNzI2OWJjNzYzYyJ9"
            target="_blank"
            rel="noreferrer"
          >
            <Headphones size={17} aria-hidden="true" />
            {tr(language, "Listen on Xiaoyuzhou", "在小宇宙收听")}
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </section>
        <section className="map-podcast-session" aria-labelledby="map-podcast-title-04">
          <div className="map-podcast-icon">
            <Headphones aria-hidden="true" />
          </div>
          <div className="map-podcast-copy">
            <p>{tr(language, "MAP Connect Podcast · Episode 04", "MAP Connect 播客 · 第 04 期")}</p>
            <h3 id="map-podcast-title-04">
              {tr(
                language,
                "Putting AI into Action",
                "让 AI 真正行动起来",
              )}
            </h3>
            <p className="map-podcast-description">
              {tr(
                language,
                "AIBUILD founder and CEO Yifei Wang walks through AI projects already in use: forecasting weekly supermarket restocking, answering tenants in WeChat groups late at night, and lowering property management fees, then shares three ways to commercialise AI.",
                "AIBUILD 创始人兼 CEO Yifei Wang 分享几个已经落地的 AI 项目：预测超市每周补货量、深夜在微信群里先接住租客、降低物业管理费，并总结 AI 商业化的三种思路。",
              )}
            </p>
            <div className="map-podcast-meta">
              <span><Clock3 aria-hidden="true" />{tr(language, "37 minutes", "37 分钟")}</span>
              <span><CalendarDays aria-hidden="true" />{tr(language, "Published 27 November 2026", "发布于 2026 年 11 月 27 日")}</span>
              <span><Presentation aria-hidden="true" />{tr(language, "Host Shan · Guest Yifei Wang", "主持 Shan · 嘉宾 Yifei Wang")}</span>
            </div>
          </div>
          <a
            className="map-podcast-cta"
            href="https://www.xiaoyuzhoufm.com/episode/6b07ea75d234c4df1007e4e1"
            target="_blank"
            rel="noreferrer"
          >
            <Headphones size={17} aria-hidden="true" />
            {tr(language, "Listen on Xiaoyuzhou", "在小宇宙收听")}
            <ExternalLink size={15} aria-hidden="true" />
          </a>
        </section>
          </div>
        </section>
        <div
          className="book-club-sessions"
          aria-label={tr(language, "Yangyang Book Club sessions", "阳阳书友会活动")}
        >
        <section className="book-club-session">
          <div className="book-club-photo">
            <ExpandableImage
              src={bookClubSessionOneImage}
              alt={tr(
                language,
                "Yangyang Book Club Session 1 table with seven shared book recommendations",
                "阳阳书友会第一期现场与七本分享书目",
              )}
              width={1440}
              height={1080}
              sizes="(max-width: 760px) 100vw, 48vw"
              language={language}
            />
          </div>
          <div className="book-club-copy">
            <p>
              {tr(
                language,
                "Yangyang Book Club · 28 February 2026",
                "阳阳书友会 · 2026 年 2 月 28 日",
              )}
            </p>
            <h3>
              {tr(
                language,
                "Session 1: Our shared bookshelf",
                "第一期：我们的共享书单",
              )}
            </h3>
            <small>
              {tr(
                language,
                "Seven books brought into one warm conversation.",
                "七本书，汇聚成一场温暖的交流。",
              )}
            </small>
            <blockquote className="book-club-reflection">
              {tr(
                language,
                "If you love yourself enough, love will overflow from you.",
                "如果你足够爱自己，那么爱就会溢出来。",
              )}
            </blockquote>
            <BookClubList
              language={language}
              books={[
                [tr(language, "Cognitive Awakening: Unlocking the Inner Drive for Self-Change", "《认知觉醒》")],
                [tr(language, "The Water of Canglang", "《沧浪之水》")],
                [tr(language, "Earthbound", "《落在地球》")],
                [tr(language, "Wu Zhihong's Psychology", "《武志红的心理学》")],
                [tr(language, "The Alchemist", "《牧羊少年奇遇记》"), "The Alchemist Paulo Coelho"],
                [tr(language, "The 7 Habits of Highly Effective People", "《高效人士的七个习惯》"), "The 7 Habits of Highly Effective People Stephen Covey"],
                [tr(language, "The Order of Time", "《时间的秩序》"), "The Order of Time Carlo Rovelli"],
              ]}
            />
          </div>
        </section>
        <section className="book-club-session">
          <div className="book-club-photo">
            <ExpandableImage
              src={bookClubSessionTwoImage}
              alt={tr(
                language,
                "Yangyang Book Club Session 2 book recommendations beside the session notes and flowers",
                "阳阳书友会第二期分享书单、活动笔记与鲜花",
              )}
              width={1824}
              height={1368}
              sizes="(max-width: 760px) 100vw, 48vw"
              language={language}
            />
          </div>
          <div className="book-club-copy">
            <p>
              {tr(
                language,
                "Yangyang Book Club · 23 August 2026",
                "阳阳书友会 · 2026 年 8 月 23 日",
              )}
            </p>
            <h3>
              {tr(
                language,
                "Session 2: Books worth sharing",
                "第二期：值得分享的书",
              )}
            </h3>
            <small>
              {tr(
                language,
                "Eight recommendations, shared in English and Chinese.",
                "八本好书，中英文书名共同呈现。",
              )}
            </small>
            <blockquote className="book-club-reflection">
              {tr(
                language,
                "Exercise can relieve fatigue and help slow cognitive decline.",
                "运动可以缓解疲劳，并有助于减缓认知下降。",
              )}
            </blockquote>
            <BookClubList
              language={language}
              books={[
                [tr(language, "Never Let Me Go", "《莫失莫忘》"), "Never Let Me Go Kazuo Ishiguro"],
                [tr(language, "Liao-Fan's Four Lessons", "《了凡四训》"), "Liao-Fan's Four Lessons"],
                [tr(language, "Treat Time as a Friend", "《把时间当作朋友》")],
                [tr(language, "The Road to Financial Freedom", "《财富自由之路》")],
                [tr(language, "The Science of Recharging After Work", "《下班后疲惫的神经科学》")],
                [tr(language, "Four Thousand Weeks: Time Management for Mortals", "《人生只有四千个礼拜》"), "Four Thousand Weeks Oliver Burkeman"],
                [tr(language, "Finding My Bella Vita: A Story of Family, Food, Fame and Working Out Who You Are", "《寻找我的美好人生：关于家庭、美食、名望与寻找自我的故事》"), "Finding My Bella Vita"],
                [tr(language, "The Five Love Languages", "《爱的五种语言》"), "The Five Love Languages Gary Chapman"],
              ]}
            />
          </div>
        </section>
        </div>
        <p className="book-affiliate-note book-club-affiliate-note">
          {tr(
            language,
            "Tap the little smiling book to peek on Amazon. As an Amazon Associate I earn from qualifying purchases.",
            "点一下微笑的小书本，就能去 Amazon 看看。作为 Amazon 联盟成员，我会从符合条件的购买中获得佣金。",
          )}
        </p>
      </div>
    </div>
  );
}

const amazonAssociateTag = "yangyangcai-22";

function amazonBookUrl(query: string) {
  return `https://www.amazon.com.au/s?${new URLSearchParams({ k: query, i: "stripbooks", tag: amazonAssociateTag })}`;
}

function BookClubList({ books, language }: { books: [title: string, amazonQuery?: string][]; language: Language }) {
  return (
    <ol>
      {books.map(([title, amazonQuery], index) => {
        const content = (
          <>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <b>{title}</b>
            {amazonQuery && (
              <span className="book-club-peek" aria-hidden="true">
                <CuteBookIcon />
              </span>
            )}
          </>
        );
        return (
          <li key={title}>
            {amazonQuery ? (
              <a
                href={amazonBookUrl(amazonQuery)}
                target="_blank"
                rel="sponsored noopener noreferrer"
                aria-label={tr(language, `${title} on Amazon`, `在 Amazon 查看${title}`)}
                title={tr(language, "Peek on Amazon", "去 Amazon 看看")}
              >
                {content}
              </a>
            ) : (
              content
            )}
          </li>
        );
      })}
    </ol>
  );
}

// Search links stay valid when a specific edition goes out of stock.
function BookBuyLink({ query, language }: { query: string; language: Language }) {
  const label = tr(language, "Peek on Amazon", "去 Amazon 看看");
  return (
    <a
      className="book-buy-link"
      href={amazonBookUrl(query)}
      target="_blank"
      rel="sponsored noopener noreferrer"
      aria-label={tr(language, `${query} on Amazon`, `在 Amazon 查看 ${query}`)}
      data-tip={label}
    >
      <CuteBookIcon />
    </a>
  );
}

// A smiling little book with a heart: the clickable mark for Amazon book links.
function CuteBookIcon() {
  return (
    <svg className="cute-book" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <path className="cute-book-heart" d="M25 3.6c.9-1.3 3.2-1 3.2.9 0 1.6-2 2.9-3.2 3.8-1.2-.9-3.2-2.2-3.2-3.8 0-1.9 2.3-2.2 3.2-.9z" />
      <rect x="5" y="7.5" width="20" height="19" rx="4.5" fill="#ffcf6b" stroke="#b5761a" strokeWidth="1.6" />
      <rect x="7.5" y="22" width="15" height="2.6" rx="1.3" fill="#fff6dc" />
      <circle cx="11.6" cy="14.6" r="1.5" fill="#4a2f0a" />
      <circle cx="18.4" cy="14.6" r="1.5" fill="#4a2f0a" />
      <ellipse cx="9.4" cy="17.6" rx="1.7" ry="1" fill="#ff9aa2" />
      <ellipse cx="20.6" cy="17.6" rx="1.7" ry="1" fill="#ff9aa2" />
      <path d="M12.7 17.4q2.3 2.6 4.6 0" fill="none" stroke="#4a2f0a" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function Books({ language }: { language: Language }) {
  return (
    <div className="window-page books-page">
      <header className="story-books-heading">
        <p className="page-pill">{tr(language, "BOOK STORIES", "书中故事")}</p>
        <h2>{tr(language, "Books I'm enjoying", "最近喜欢的书")}</h2>
        <p>
          {tr(
            language,
            "A few books I'm reading now and recently finished.",
            "一些正在读和最近读完的书。",
          )}
        </p>
      </header>
      <ScrollHint language={language} />
      <div
        className="book-list"
        role="region"
        tabIndex={0}
        aria-label={tr(language, "Scrollable book shelf", "可横向滚动的书架")}
      >
        <article className="book-entry">
          <Image src={cloudShopBookImage} alt={tr(language, "Moments We Shared book cover", "《云边有个小卖部》封面")} width={640} height={860} />
          <div className="book-entry-copy">
            <p className="page-pill">{tr(language, "Reading list", "书单")}</p>
            <h3>{tr(language, "Moments We Shared", "云边有个小卖部")}</h3>
            <p className="book-author">{tr(language, "Zhang Jiajia", "张嘉佳")}</p>
            <p className="book-published"><CalendarDays />{tr(language, "Published in July 2018", "出版于 2018 年 7 月")}</p>
            <p className="book-summary">{tr(language, "A tender story of Liu Shisan, family, homecoming, love, and growing up in the mountain town of Yunbian.", "一个关于刘十三、亲情、归乡、爱与成长的温柔故事，发生在山间的云边镇。")}</p>
          </div>
        </article>
        <article className="book-entry">
          <Image src={navalAlmanackBookImage} alt={tr(language, "The Almanack of Naval Ravikant book cover", "《纳瓦尔宝典》封面")} width={640} height={860} />
          <div className="book-entry-copy">
            <p className="page-pill">{tr(language, "Reading list", "书单")}</p>
            <h3>{tr(language, "The Almanack of Naval Ravikant", "纳瓦尔宝典")}</h3>
            <p className="book-author">Eric Jorgenson</p>
            <p className="book-published"><CalendarDays />{tr(language, "Published in August 2020", "出版于 2020 年 8 月")}</p>
            <p className="book-summary">{tr(language, "A curated collection of Naval Ravikant’s ideas on building wealth, exercising judgment, and finding lasting happiness.", "一本整理纳瓦尔·拉维坎特关于创造财富、提升判断力与寻找长期幸福观点的作品。")}</p>
            <BookBuyLink query="The Almanack of Naval Ravikant Eric Jorgenson" language={language} />
          </div>
        </article>
        <article className="book-entry">
          <Image
            src={mercyBookImage}
            alt={tr(
              language,
              "Relations of Grace book cover",
              "《仁慈的关系》封面",
            )}
            width={640}
            height={860}
          />
          <div className="book-entry-copy">
            <p className="page-pill">
              {tr(language, "Current focus", "正在阅读")}
            </p>
            <h3>{tr(language, "Relations of Grace", "仁慈的关系")}</h3>
            <p className="book-author">
              {tr(language, "László Krasznahorkai", "克拉斯诺霍尔卡伊·拉斯洛")}
            </p>
            <p className="book-published">
              <CalendarDays />
              {tr(
                language,
                "First published 1986 · Chinese edition 2020",
                "初版于 1986 年 · 中文版于 2020 年出版",
              )}
            </p>
            <p className="book-summary">
              {tr(
                language,
                "Eight stories about people searching for grace in uncertain times.",
                "八个关于人们在不确定中寻找仁慈的故事。",
              )}
            </p>
          </div>
        </article>
        <article className="book-entry">
          <Image
            src={nexusBookImage}
            alt={tr(language, "Nexus book cover", "《智人之上》封面")}
            width={640}
            height={860}
          />
          <div className="book-entry-copy">
            <p className="page-pill">
              {tr(language, "Current focus", "正在阅读")}
            </p>
            <h3>{tr(language, "Nexus", "智人之上")}</h3>
            <p className="book-author">Yuval Noah Harari</p>
            <p className="book-published">
              <CalendarDays />
              {tr(language, "Published in 2024", "出版于 2024 年")}
            </p>
            <p className="book-summary">
              {tr(
                language,
                "How information networks shape power, society, and truth.",
                "讲述信息网络如何塑造权力、社会与真相。",
              )}
            </p>
            <BookBuyLink query="Nexus Yuval Noah Harari" language={language} />
          </div>
        </article>
        <article className="book-entry">
          <Image
            src={alchemistBookImage}
            alt={tr(
              language,
              "The Alchemist book cover",
              "《牧羊少年奇幻之旅》封面",
            )}
            width={640}
            height={860}
          />
          <div className="book-entry-copy">
            <p className="page-pill">
              {tr(language, "Recently finished", "最近读完")}
            </p>
            <h3>{tr(language, "The Alchemist", "牧羊少年奇幻之旅")}</h3>
            <p className="book-author">Paulo Coelho</p>
            <p className="book-published">
              <CalendarDays />
              {tr(language, "First published in 1988", "初版于 1988 年")}
            </p>
            <p className="book-summary">
              {tr(
                language,
                "A shepherd's journey about dreams, courage, and finding your path.",
                "一个关于梦想、勇气与寻找自己道路的旅程。",
              )}
            </p>
            <BookBuyLink query="The Alchemist Paulo Coelho" language={language} />
          </div>
        </article>
        <article className="book-entry">
          <Image
            src={phoenixProjectBookImage}
            alt={tr(
              language,
              "The Phoenix Project book cover",
              "《凤凰项目》封面",
            )}
            width={640}
            height={860}
          />
          <div className="book-entry-copy">
            <p className="page-pill">
              {tr(language, "Recently finished", "最近读完")}
            </p>
            <h3>{tr(language, "The Phoenix Project", "凤凰项目")}</h3>
            <p className="book-author">
              Gene Kim, Kevin Behr &amp; George Spafford
            </p>
            <p className="book-published">
              <CalendarDays />
              {tr(language, "First published in 2013", "初版于 2013 年")}
            </p>
            <p className="book-summary">
              {tr(
                language,
                "A DevOps novel about improving flow, collaboration, and delivery in a struggling IT organisation.",
                "一部关于陷入困境的 IT 团队如何通过 DevOps 改善流程、协作与交付的商业小说。",
              )}
            </p>
            <BookBuyLink query="The Phoenix Project Gene Kim" language={language} />
          </div>
        </article>
        <article className="book-entry">
          <Image
            src={educatedBookImage}
            alt={tr(
              language,
              "Educated book cover",
              "《你当像鸟飞往你的山》封面",
            )}
            width={640}
            height={860}
          />
          <div className="book-entry-copy">
            <p className="page-pill">
              {tr(language, "Recently finished", "最近读完")}
            </p>
            <h3>{tr(language, "Educated", "你当像鸟飞往你的山")}</h3>
            <p className="book-author">Tara Westover</p>
            <p className="book-published">
              <CalendarDays />
              {tr(language, "Published in 2018", "出版于 2018 年")}
            </p>
            <p className="book-summary">
              {tr(
                language,
                "A memoir about education, self-invention, and finding a life beyond the world that shaped you.",
                "一部关于教育、自我重塑，以及走出原生世界寻找人生方向的回忆录。",
              )}
            </p>
            <BookBuyLink query="Educated Tara Westover" language={language} />
          </div>
        </article>
      </div>
      <p className="book-affiliate-note">
        {tr(
          language,
          "As an Amazon Associate I earn from qualifying purchases. Buying through these links costs you nothing extra.",
          "作为 Amazon 联盟成员，我会从符合条件的购买中获得佣金，通过这些链接购买不会让你多花钱。",
        )}
      </p>
    </div>
  );
}

function Fun({ language }: { language: Language }) {
  return (
    <div className="window-page fun-page">
      <PageIntro
        eyebrow={tr(language, "My Happy Place", "我的快乐天地")}
        title={tr(language, "Just for Fun", "兴趣时光")}
        description={tr(
          language,
          "When I’m not architecting data pipelines, I’m usually at the potter’s wheel or exploring digital realms.",
          "不设计数据管道的时候，我通常在陶艺转盘前，或探索数字世界。",
        )}
       />
       <ToolsAndSkills language={language} />
       <div className="fun-grid">
        <AnimationShelf language={language} />
        <section className="fun-books fun-window-frame">
          <h3 className="fun-window-bar">
            {tr(language, "reading.shelf", "阅读.书架")}
          </h3>
          <Books language={language} />
        </section>
        <section className="pottery-window fun-window-frame">
          <h3 className="fun-window-bar">
            {tr(language, "pottery.studio", "陶艺.工作室")}
          </h3>
          <div className="pottery-images">
            <Image
              src={potteryOneImage}
              alt={tr(
                language,
                "Handmade pottery in progress",
                "手工陶艺制作过程",
              )}
              width={400}
              height={280}
            />
            <Image
              src={potteryTwoImage}
              alt={tr(
                language,
                "Colourful glazed pottery",
                "色彩丰富的釉面陶艺",
              )}
              width={400}
              height={280}
            />
            <Image
              src={potteryThreeImage}
              alt={tr(
                language,
                "Freshly shaped ceramic spoons",
                "刚刚塑形完成的陶瓷勺",
              )}
              width={800}
              height={360}
            />
          </div>
        </section>
        <section className="games-window fun-window-frame">
          <h3 className="fun-window-bar">
            {tr(language, "gaming.log", "游戏.日志")}
          </h3>
          <div className="game-card game-card-link">
            <Image
              src={splitFictionImage}
              alt={tr(
                language,
                "Split Fiction game cover",
                "《双影奇境》游戏封面",
              )}
              width={60}
              height={60}
            />
            <span>
              <b>Split Fiction</b>
              <small>
                {tr(
                  language,
                  "Sci-fi meets fantasy co-op",
                  "科幻与奇幻交织的合作冒险",
                )}
              </small>
              <OnlineRating
                language={language}
                compact
                score="9.1/10"
                source="Metacritic"
                href="https://www.metacritic.com/game/split-fiction/"
              />
            </span>
            <a
              href="https://www.ea.com/en/games/split-fiction/split-fiction"
              target="_blank"
              rel="noreferrer"
              aria-label={tr(
                language,
                "Visit the official Split Fiction website",
                "访问《双影奇境》官方网站",
              )}
            >
              <ExternalLink size={15} />
            </a>
          </div>
          <GameCard
            image={itTakesTwoImage}
            title="It Takes Two"
            note={tr(language, "Co-op masterpiece", "合作游戏佳作")}
            score="8.8/10"
            ratingHref="https://www.metacritic.com/game/it-takes-two/"
            language={language}
          />
          <GameCard
            image={hogwartsLegacyImage}
            title="Hogwarts Legacy"
            note={tr(language, "Magical explorer", "魔法世界探索")}
            score="8.4/10"
            ratingHref="https://www.metacritic.com/game/hogwarts-legacy/"
            language={language}
          />
          <GameCard
            image={pokemonGoImage}
            title="Pokémon GO"
            note={tr(
              language,
              "Explore the world together",
              "一起探索现实世界",
            )}
            score="69/100"
            ratingHref="https://www.metacritic.com/game/pokemon-go/"
            language={language}
          />
        </section>
        <section className="conference-window fun-window-frame">
          <h3 className="fun-window-bar">
            {tr(language, "festival.calendar", "游戏节.日历")}
          </h3>
          <div className="conference-body">
            <div className="conference-mark">
              <PartyPopper />
            </div>
            <div className="conference-copy">
              <p className="page-pill">
                {tr(language, "Gaming festival", "游戏节")}
              </p>
              <h3>PAX Aus 2026</h3>
              <p>
                {tr(
                  language,
                  "Three days of games, live experiences, tournaments, panels, and community at Australia’s biggest celebration of gaming culture.",
                  "澳大利亚规模最大的游戏文化盛会，带来三天的游戏体验、赛事、论坛与社区活动。",
                )}
              </p>
              <div className="conference-meta">
                <span>
                  <CalendarDays />
                  {tr(
                    language,
                    "9 to 11 October 2026",
                    "2026 年 10 月 9 日至 11 日",
                  )}
                </span>
                <span>
                  <MapPin />
                  {tr(language, "MCEC, Melbourne", "墨尔本 MCEC")}
                </span>
              </div>
            </div>
            <a
              className="conference-cta"
              href="https://aus.paxsite.com/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                {tr(language, "Official festival website", "游戏节官方网站")}
              </span>
              <strong>
                {tr(language, "Explore PAX Aus", "了解 PAX Aus")}
                <ExternalLink size={15} />
              </strong>
            </a>
          </div>
        </section>
        <section className="conference-window energy-conference fun-window-frame">
          <h3 className="fun-window-bar">
            {tr(language, "energy.calendar", "能源.日历")}
          </h3>
          <div className="conference-body">
            <div className="conference-mark">
              <Zap />
            </div>
            <div className="conference-copy">
              <p className="page-pill">
                {tr(language, "Energy conference", "能源行业会议")}
              </p>
              <h3>All-Energy Australia 2026</h3>
              <p>
                {tr(
                  language,
                  "Two days of ideas, technology, and conversations shaping Australia's clean-energy transition, from grids and storage to energy management and electric mobility.",
                  "聚焦澳大利亚清洁能源转型的两天行业盛会，涵盖电网、储能、能源管理与电动交通等技术、观点和交流。",
                )}
              </p>
              <div className="conference-meta">
                <span>
                  <CalendarDays />
                  {tr(
                    language,
                    "28 to 29 October 2026",
                    "2026 年 10 月 28 日至 29 日",
                  )}
                </span>
                <span>
                  <MapPin />
                  {tr(language, "MCEC, Melbourne", "墨尔本 MCEC")}
                </span>
              </div>
            </div>
            <a
              className="conference-cta"
              href="https://www.all-energy.com.au/"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                {tr(language, "Official event website", "活动官方网站")}
              </span>
              <strong>
                {tr(language, "Explore All-Energy", "了解 All-Energy")}
                <ExternalLink size={15} />
              </strong>
            </a>
          </div>
        </section>
        <section className="conference-window api-conference fun-window-frame">
          <h3 className="fun-window-bar">
            {tr(language, "technology.calendar", "科技.日历")}
          </h3>
          <div className="conference-body">
            <div className="conference-mark">
              <Network />
            </div>
            <div className="conference-copy">
              <p className="page-pill">
                {tr(language, "Technology conference", "科技会议")}
              </p>
              <h3>APIdays Australia 2026</h3>
              <p>
                {tr(
                  language,
                  "A conference I’m planning to attend this year, exploring API design, security, AI-driven automation, governance, and the technology shaping human-centric public and private services.",
                  "我计划今年参加这场会议，了解 API 设计、安全、AI 驱动的自动化与治理，以及塑造以人为本的公共和私营服务的技术。",
                )}
              </p>
              <div className="conference-meta">
                <span>
                  <CalendarDays />
                  {tr(
                    language,
                    "28 to 29 October 2026",
                    "2026 年 10 月 28 日至 29 日",
                  )}
                </span>
                <span>
                  <MapPin />
                  {tr(language, "MCEC, Melbourne", "墨尔本 MCEC")}
                </span>
              </div>
            </div>
            <a
              className="conference-cta"
              href="https://www.apidays.global/events/australia"
              target="_blank"
              rel="noreferrer"
            >
              <span>
                {tr(language, "Official conference website", "会议官方网站")}
              </span>
              <strong>
                {tr(language, "Explore APIdays", "了解 APIdays")}
                <ExternalLink size={15} />
              </strong>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}

function AnimationShelf({ language }: { language: Language }) {
  const shows = [
    {
      image: fanRenImage,
      title: "A Record of a Mortal Journey to Immortality",
      titleZh: "凡人修仙传",
    },
    {
      image: guangYinImage,
      title: "Beyond the Timescape",
      titleZh: "光阴之外",
    },
    { image: muShenImage, title: "Tales of Herding Gods", titleZh: "牧神记" },
    { image: xianNiImage, title: "Renegade Immortal", titleZh: "仙逆" },
    { image: jianLaiImage, title: "Sword of Coming", titleZh: "剑来" },
  ];
  return (
    <section className="animation-window fun-window-frame">
      <h3 className="fun-window-bar">
        {tr(language, "animation.watch", "动画.追看")}
      </h3>
      <div className="animation-window-body">
        <header>
          <span className="animation-mark">
            <Tv />
          </span>
          <div>
            <p className="page-pill">
              {tr(language, "Animation & donghua", "动画与国漫")}
            </p>
            <h3>
              {tr(
                language,
                "Stories I keep coming back to",
                "让我反复回味的动画世界",
              )}
            </h3>
            <p>
              {tr(
                language,
                "Cultivation worlds, unforgettable journeys, and characters worth cheering for.",
                "修仙世界、难忘旅程，以及值得一路陪伴的角色。",
              )}
            </p>
          </div>
        </header>
        <ScrollHint language={language} />
        <div
          className="animation-grid"
          role="region"
          tabIndex={0}
          aria-label={tr(
            language,
            "Scrollable animation shelf",
            "可横向滚动的动画列表",
          )}
        >
          {shows.map((show) => (
            <article key={show.titleZh}>
              <Image
                src={show.image}
                alt={`${language === "zh" ? show.titleZh : show.title} poster`}
                width={680}
                height={1000}
              />
              <div>
                <b>{language === "zh" ? show.titleZh : show.title}</b>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function GameCard({
  image,
  title,
  note,
  score,
  ratingHref,
  language,
}: {
  image: StaticImageData | string;
  title: string;
  note: string;
  score: string;
  ratingHref: string;
  language: Language;
}) {
  return (
    <div className="game-card">
      <Image
        src={image}
        alt={`${title} ${tr(language, "game cover", "游戏封面")}`}
        width={72}
        height={72}
      />
      <span>
        <b>{title}</b>
        <small>{note}</small>
        <OnlineRating
          language={language}
          compact
          score={score}
          source="Metacritic"
          href={ratingHref}
        />
      </span>
    </div>
  );
}

function OnlineRating({
  language,
  score,
  source,
  href,
  compact = false,
}: {
  language: Language;
  score: string;
  source: string;
  href: string;
  compact?: boolean;
}) {
  return (
    <a
      className={`online-rating ${compact ? "compact" : ""}`}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={tr(
        language,
        `${score} on ${source}`,
        `${score}，来源：${source}`,
      )}
    >
      <Star size={14} />
      <b>{score}</b>
      <span>{source}</span>
      <ExternalLink size={11} />
    </a>
  );
}

function friendLinks(language: Language) {
  return [
    {
      group: "stories" as const,
      title: "Bedtime Stories for Kids: Gula",
      kind: tr(language, "Friend's kids app", "朋友制作的儿童 App"),
      description: tr(
        language,
        "A bedtime stories app for kids, created by a friend to make winding down feel warm and imaginative.",
        "朋友制作的儿童睡前故事 App，用温暖而富有想象力的故事陪伴孩子入睡。",
      ),
      href: "https://apps.apple.com/app/id6746958416",
      actionLabel: tr(language, "View on the App Store", "在 App Store 查看"),
      image: gulaAppIcon,
      icon: BookOpen,
    },
    {
      group: "stories" as const,
      title: tr(language, "The Joke Shop", "The Joke Shop 喜剧现场"),
      kind: tr(language, "Live comedy", "现场喜剧"),
      description: tr(
        language,
        "A welcoming live showcase with brilliant comedians on an intimate stage.",
        "在亲密舞台上遇见精彩喜剧演员的轻松现场。",
      ),
      href: "https://events.humanitix.com/the-joke-shop",
      actionLabel: tr(language, "Book now", "立即订票"),
      aboutHref: "https://www.instagram.com/thejokeshopcomedy",
      aboutLabel: tr(language, "Follow us", "关注我们"),
      image: jokeShopImage,
    },
    {
      group: "stories" as const,
      title: tr(language, "Hammer Philosophy", "锤子哲学"),
      kind: tr(language, "Friend's book", "朋友的书"),
      description: tr(
        language,
        "A thoughtful book about clearing away noise and slowly becoming yourself.",
        "一本关于敲掉噪音、慢慢成为自己的思考之书。",
      ),
      href: "https://www.trybooking.com/events/landing/1604518?qr=true",
      actionLabel: tr(language, "Buy now", "立即购买"),
      image: hammerPhilosophyImage,
    },
    {
      group: "stories" as const,
      title: tr(language, "So What", "又怎样 SO WHAT"),
      kind: tr(language, "Podcast", "播客"),
      description: tr(
        language,
        "Warm, honest conversations about life in Australia and questions without standard answers.",
        "聊澳洲生活、成长，以及那些没有标准答案的问题。",
      ),
      href: "https://podcasts.apple.com/us/podcast/%E5%8F%88%E6%80%8E%E6%A0%B7-so-what/id1861253766",
      actionLabel: tr(language, "Listen now", "立即收听"),
      image: soWhatPodcastImage,
    },
    {
      group: "stories" as const,
      title: tr(language, "Chat & Chill", "人间随便聊，Chat & Chill"),
      kind: tr(language, "Podcast", "播客"),
      description: tr(
        language,
        "Two Chinese women living in Australia talk about life, growth, and the real questions that don't have easy answers.",
        "两个在澳洲生活的中国女性，聊生活、成长，也聊那些没有标准答案却值得被听见的真实困惑。",
      ),
      href: "https://www.xiaoyuzhoufm.com/podcast/6828413e137a629097a0bf0f",
      actionLabel: tr(language, "Listen now", "立即收听"),
      aboutHref: "https://yaojin-homepage.vercel.app/#home",
      image: chatAndChillImage,
    },
    {
      group: "people" as const,
      title: tr(language, "Grow with Rui", "曲大方妈妈 · ICF教练"),
      kind: tr(language, "ICF coach", "ICF 教练"),
      description: tr(
        language,
        "From Xi'an to Melbourne, a coach-mom reimagining growth through curiosity.",
        "一个在墨尔本重新养育自己的ICF教练，陪你用提问找到答案。",
      ),
      href: "https://grow-with-rui.lovable.app",
      actionLabel: tr(language, "Visit website", "访问网站"),
      image: growWithRuiImage,
    },
    {
      group: "tools" as const,
      title: "Chlorophyll Learn",
      kind: tr(language, "Friend's Claude Code plugin", "朋友制作的 Claude Code 插件"),
      description: tr(
        language,
        "A Claude Code plugin created by a friend to support learning while you build.",
        "朋友制作的 Claude Code 插件，让你在动手构建的同时更好地学习。",
      ),
      href: "https://github.com/matt-chlorophyll/chlorophyll-learn",
      actionLabel: tr(language, "View on GitHub", "在 GitHub 查看"),
      image: chlorophyllLearnImage,
      coverMode: "screenshot" as const,
      icon: Terminal,
    },
    {
      group: "tools" as const,
      title: "CamMicTest",
      kind: tr(language, "Browser tool", "浏览器工具"),
      description: tr(
        language,
        "A quick, private way to test your camera and microphone directly in your browser.",
        "直接在浏览器中快速、私密地测试摄像头与麦克风。",
      ),
      href: "https://cammictest.com/",
      actionLabel: tr(language, "Test your setup", "测试设备"),
      image: camMicTestImage,
      icon: Camera,
    },
    {
      group: "tools" as const,
      title: "HuTouchUI",
      kind: tr(language, "UI toolkit", "UI 工具集"),
      description: tr(
        language,
        "A practical collection of UI resources and tools for creating polished digital experiences.",
        "一个实用的 UI 资源与工具集合，帮助创作者打造精致的数字体验。",
      ),
      href: "https://www.hutouchui.com/zh",
      actionLabel: tr(language, "Visit website", "访问网站"),
      image: huTouchUIImage,
      icon: Wrench,
    },
    {
      group: "people" as const,
      title: "Ella Liu",
      kind: tr(language, "Friend's personal website", "朋友的个人网站"),
      description: tr(
        language,
        "Ella Liu's personal portfolio, showcasing her work, projects, and professional journey.",
        "Ella Liu 的个人作品集网站，展示她的作品、项目与职业经历。",
      ),
      href: "https://ellaliu-portfolio.vercel.app/",
      actionLabel: tr(language, "Visit website", "访问网站"),
      image: ellaLiuPortfolioImage,
      coverMode: "screenshot" as const,
      icon: Globe2,
    },
    {
      group: "people" as const,
      title: "Ken Chen",
      kind: tr(language, "Personal website", "个人网站"),
      description: tr(
        language,
        "Ken Chen's personal corner of the web, featuring his work, ideas, and interests.",
        "Ken Chen 的个人网站，分享他的作品、想法与兴趣。",
      ),
      href: "https://kenchen.info",
      actionLabel: tr(language, "Visit website", "访问网站"),
      image: kenChenImage,
      icon: Globe2,
    },
    {
      group: "people" as const,
      title: "Xiangyuzhou",
      kind: tr(language, "Personal website", "个人网站"),
      description: tr(
        language,
        "Xiangyuzhou's personal corner of the web, sharing projects, ideas, and interests.",
        "Xiangyuzhou 的个人网站，分享项目、想法与兴趣。",
      ),
      href: "https://xiangyuzhou.xyz/",
      actionLabel: tr(language, "Visit website", "访问网站"),
      image: xiangyuzhouImage,
      coverMode: "screenshot" as const,
      icon: Globe2,
    },
    {
      group: "tools" as const,
      title: "Pingcheng Tech",
      kind: tr(language, "Technology", "科技"),
      description: tr(
        language,
        "Visit Pingcheng Tech's official website to explore its work and latest updates.",
        "访问 Pingcheng Tech 官方网站，了解其项目与最新动态。",
      ),
      href: "https://www.pingchengtech.com",
      actionLabel: tr(language, "Visit website", "访问网站"),
      image: pingchengTechImage,
      icon: Globe2,
    },
    {
      group: "tools" as const,
      title: "Sky Nova",
      kind: tr(language, "AI agents & software", "智能体与软件开发"),
      description: tr(
        language,
        "A Melbourne technology company building custom AI agents, software systems, and workflow automation for businesses.",
        "一家墨尔本的科技公司，为企业定制 AI 智能体、软件系统与流程自动化方案。",
      ),
      href: "https://ai.skynova.com.au/",
      actionLabel: tr(language, "Visit website", "访问网站"),
      image: skyNovaImage,
      coverMode: "screenshot" as const,
      icon: Globe2,
    },
    {
      group: "people" as const,
      title: tr(
        language,
        "A Woman with Love and Courage",
        "一位充满爱与勇气的女性",
      ),
      kind: tr(language, "Personal blog", "个人博客"),
      description: tr(
        language,
        "Luna Wen's reflections on life, growth, love, and finding the courage to move forward.",
        "Luna Wen 关于生活、成长与爱的思考，也记录着勇敢前行的力量。",
      ),
      href: "https://blog.lunawen.com/",
      actionLabel: tr(language, "Read the blog", "阅读博客"),
      image: lunaWenBlogImage,
    },
    {
      group: "people" as const,
      title: "Arina",
      kind: tr(
        language,
        "Frontend Engineer & Independent Builder",
        "前端工程师与独立开发者",
      ),
      description: tr(
        language,
        "A Melbourne-based frontend engineer and independent builder turning ideas into thoughtful products across web, mobile, and AI.",
        "一位常驻墨尔本、专注前端的软件工程师与独立开发者，将创意转化为用心打造的 Web、移动端与 AI 产品。",
      ),
      href: "https://arina-dev.com/",
      actionLabel: tr(language, "Visit website", "访问网站"),
      image: arinaDevImage,
    },
  ];
}

function Links({ language }: { language: Language }) {
  const loved = [
    {
      title: "Mutoo",
      label: tr(language, "Creative home", "创意主页"),
      description: tr(
        language,
        "A thoughtful space for ideas, writing, and creative exploration.",
        "一个分享想法、文字与创意探索的空间。",
      ),
      href: "https://mutoo.im/",
      icon: Sparkles,
    },
    {
      title: "Sixdoku",
      label: tr(language, "Playdate game", "Playdate 游戏"),
      description: tr(
        language,
        "A compact logic puzzle created for the Playdate console.",
        "一款为 Playdate 掌机打造的精巧逻辑解谜游戏。",
      ),
      href: "https://mutoo.itch.io/sixdoku",
      icon: Gamepad2,
    },
    {
      title: "Critterpedia Plus",
      label: tr(language, "Companion app", "游戏助手"),
      description: tr(
        language,
        "A handy companion for discovering critters and finding what is still missing.",
        "一个帮助发现生物并找出收藏中缺失内容的实用助手。",
      ),
      href: "https://critterpedia-plus.mutoo.im/#/discovery/insects",
      icon: Bug,
    },
  ];
  const links = [
    {
      title: "Omdena",
      category: tr(language, "Collaborative AI", "协作式 AI"),
      description: tr(
        language,
        "A global community building real-world AI solutions through collaborative challenges.",
        "一个通过协作式挑战构建真实世界 AI 解决方案的全球社区。",
      ),
      href: "https://www.omdena.com/",
      icon: Network,
      tone: "blue",
    },
    {
      title: "Make AI Practical",
      category: tr(language, "AI community", "AI 社区"),
      description: tr(
        language,
        "Real AI, real life, real connection. Practical learning and community around useful AI.",
        "真实 AI，真实生活，真实连接。围绕实用 AI 的学习与社区。",
      ),
      href: "https://www.makeaipractical.com.au/",
      icon: Globe2,
      tone: "green",
    },
    {
      title: "Home Essentials",
      category: tr(language, "Business project", "商业项目"),
      description: tr(
        language,
        "An Australian online store for thoughtful gifts, home decor, craft supplies, and everyday essentials.",
        "一家澳大利亚在线商店，提供用心挑选的礼品、家居装饰、手工用品和日常好物。",
      ),
      href: "https://home-essentials.com.au/",
      icon: Store,
      tone: "peach",
    },
    {
      title: tr(language, "Knowledge Agent Workshop", "知识智能体工作坊"),
      category: tr(language, "Hands-on workshop", "实践工作坊"),
      description: tr(
        language,
        "Build a personal Knowledge Agent in a practical three-hour workshop.",
        "在三小时的实践工作坊中，构建属于自己的知识智能体。",
      ),
      href: "https://www.eventbrite.com.au/e/stop-taking-notes-only-build-a-personal-knowledge-agent-in-3-hours-tickets-1993965180531?aff=erelpanelorg",
      icon: Presentation,
      tone: "gold",
    },
  ];
  const [activeFriendGroup, setActiveFriendGroup] = useState<"stories" | "people" | "tools">("stories");
  const friends = friendLinks(language);
  const friendGroups = [
    { id: "stories" as const, label: tr(language, "Stories & Media", "故事与媒体") },
    { id: "people" as const, label: tr(language, "People & Services", "人物与服务") },
    { id: "tools" as const, label: tr(language, "Tools & Technology", "工具与科技") },
  ];
  return (
    <div className="window-page links-page">
      <PageIntro
        eyebrow={tr(language, "People and places I value", "我珍视的人与空间")}
        title={tr(language, "Contact, Friends & Links", "联系、朋友与链接")}
        description={tr(
          language,
          "Ways to contact me, creative work from people I care about, and places connected to my own work.",
          "这里汇集联系我的方式、我珍视的人们带来的创作，以及与我相关的项目和社区。",
        )}
      />
      <section className="links-contact-section" aria-labelledby="links-contact-title">
        <header>
          <p className="page-pill">{tr(language, "Contact", "联系我")}</p>
          <h3 id="links-contact-title">{tr(language, "Let’s stay connected.", "和我保持联系。")}</h3>
          <p>{tr(language, "Find me where I share professional updates, community work, and things I am building.", "你可以在这里看到我的职业动态、社区活动和正在构建的项目。")}</p>
        </header>
        <div className="contact-grid">
          <article>
            <LinkedInMark />
            <h3>LinkedIn</h3>
            <p>{tr(language, "Professional journey, community work, and engineering updates.", "职业经历、社区工作和工程动态。")}</p>
            <a href="https://www.linkedin.com/in/yangyangcai" target="_blank" rel="noreferrer">{tr(language, "Visit profile", "访问主页")} <ExternalLink size={15} /></a>
          </article>
          <article>
            <GitHubMark />
            <h3>GitHub</h3>
            <p>{tr(language, "Projects, experiments, and code from my data and AI journey.", "记录我的数据与 AI 项目、实验和代码。")}</p>
            <a href="https://github.com/DANancy" target="_blank" rel="noreferrer">{tr(language, "View GitHub", "查看 GitHub")} <ExternalLink size={15} /></a>
          </article>
          <article>
            <Mail aria-hidden="true" />
            <h3>{tr(language, "Email", "电子邮箱")}</h3>
            <p>{tr(language, "For thoughtful conversations, collaborations, and opportunities.", "欢迎通过邮件交流想法、合作与机会。")}</p>
            <a href="mailto:yangyangcai.au@gmail.com">{tr(language, "Send an email", "发送邮件")} <ExternalLink size={15} /></a>
          </article>
        </div>
      </section>
      <Guestbook language={language} />
      <section className="loved-links">
        <header>
          <div>
            <p className="loved-label">
              <Heart aria-hidden="true" fill="currentColor" />{" "}
              {tr(language, "Loved", "珍爱")}
            </p>
            <h3>Mutoo</h3>
          </div>
          <p>
            {tr(
              language,
              "A collection of thoughtful games, useful tools, and digital projects created by Mutoo.",
              "这里收集了 Mutoo 创作的精彩游戏、实用工具与数字项目。",
            )}
          </p>
        </header>
        <div
          className="loved-links-grid"
          role="region"
          tabIndex={0}
          aria-label={tr(
            language,
            "Scrollable loved links",
            "可横向滚动的珍爱链接",
          )}
        >
          {loved.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.href}>
                <span className="loved-icon">
                  <Icon aria-hidden="true" />
                </span>
                <p>{item.label}</p>
                <h4>{item.title}</h4>
                <small>{item.description}</small>
                <a href={item.href} target="_blank" rel="noreferrer">
                  <span>{tr(language, "Explore", "去看看")}</span>
                  <ExternalLink size={15} />
                </a>
              </article>
            );
          })}
        </div>
      </section>
      <section className="friends-links fun-window-frame">
        <h3 className="fun-window-bar">
          {tr(language, "friends.share", "朋友.分享")}
        </h3>
        <div className="friends-links-body">
          <header>
            <p className="page-pill">{tr(language, "Friends", "朋友")}</p>
            <h3>{tr(language, "Made by friends", "朋友们的创作")}</h3>
            <p>
              {tr(
                language,
                "Books, podcasts, coaching, and live comedy worth discovering.",
                "值得发现的书籍、播客、教练服务与现场喜剧。",
              )}
            </p>
          </header>
          <div className="friends-filter" aria-label={tr(language, "Filter friends by type", "按类型筛选朋友链接")}>
            {friendGroups.map((group) => {
              const count = friends.filter((item) => item.group === group.id).length;
              return (
                <button
                  type="button"
                  key={group.id}
                  aria-pressed={activeFriendGroup === group.id}
                  onClick={() => setActiveFriendGroup(group.id)}
                >
                  <span>{group.label}</span>
                  <small>{count}</small>
                </button>
              );
            })}
          </div>
          <div
            className="friends-links-grid"
            role="region"
            tabIndex={0}
            aria-label={tr(
              language,
              `${friendGroups.find((group) => group.id === activeFriendGroup)?.label} friend links`,
              `${friendGroups.find((group) => group.id === activeFriendGroup)?.label}朋友链接`,
            )}
          >
            {/* Every group stays in the HTML so crawlers see all links; inactive tabs are just hidden. */}
            {friends.map((item) => {
              const FriendIcon = ("icon" in item ? item.icon : undefined) ?? Globe2;
              return (
              <article key={item.href} hidden={item.group !== activeFriendGroup}>
                {"image" in item && item.image ? (
                  <ExpandableImage
                    src={item.image}
                    alt={`${item.title} ${tr(language, "cover", "封面")}`}
                    width={720}
                    height={720}
                    language={language}
                    className={`friend-cover-expand ${"coverMode" in item && item.coverMode === "screenshot" ? "friend-cover-screenshot" : ""}`}
                  />
                ) : (
                  <div className="friend-tool-cover" aria-hidden="true">
                    <FriendIcon />
                    <span>{item.title}</span>
                  </div>
                )}
                <div>
                  <p>{item.kind}</p>
                  <h4>{item.title}</h4>
                  <small>{item.description}</small>
                  <div className="friend-card-actions">
                    <a href={item.href} target="_blank" rel="noreferrer">
                      <span>
                        {"actionLabel" in item
                          ? item.actionLabel
                          : tr(language, "Listen or visit", "收听或访问")}
                      </span>
                      <ExternalLink size={14} />
                    </a>
                    {"aboutHref" in item && item.aboutHref && (
                      <a href={item.aboutHref} target="_blank" rel="noreferrer">
                        <span>
                          {"aboutLabel" in item
                            ? item.aboutLabel
                            : tr(language, "More about us", "了解更多")}
                        </span>
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="personal-links fun-window-frame">
        <h3 className="fun-window-bar">
          {tr(language, "yangyang.links", "阳阳.链接")}
        </h3>
        <div className="personal-links-body">
          <header className="my-links-heading">
            <p className="page-pill">{tr(language, "My links", "我的链接")}</p>
            <h3>{tr(language, "Around my work", "与我的工作相关")}</h3>
            <p>
              {tr(
                language,
                "A compact shelf of communities and projects connected to my work.",
                "一个紧凑的链接架，收集与我工作相关的社区和项目。",
              )}
            </p>
          </header>
          <div
            className="links-grid"
            role="region"
            tabIndex={0}
            aria-label={tr(
              language,
              "Scrollable personal links",
              "可横向滚动的个人链接",
            )}
          >
            {links.map((link, index) => {
              const Icon = link.icon;
              return (
                <article className={`link-card ${link.tone}`} key={link.href}>
                  <div className="link-card-top">
                    <span className="link-card-icon">
                      <Icon aria-hidden="true" />
                    </span>
                    <span className="link-card-number">0{index + 1}</span>
                  </div>
                  <p className="link-category">{link.category}</p>
                  <h3>{link.title}</h3>
                  <p className="link-description">{link.description}</p>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${tr(language, "Visit", "访问")} ${link.title}`}
                  >
                    <span>{tr(language, "Explore", "去看看")}</span>
                    <ExternalLink size={16} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
type NoteColor = "yellow" | "mint" | "pink" | "cyan" | "purple";
type NoteShape = "cloud" | "star" | "tree" | "candy" | "note";
type GuestbookMessage = {
  id?: string;
  date: string;
  name: string;
  message: string;
  messageEn?: string;
  messageZh?: string;
  color?: string;
  shape?: string;
};
type MyNote = GuestbookMessage & { id: string; editKey: string };

const noteColors: NoteColor[] = ["cyan", "mint", "yellow", "pink", "purple"];
const noteShapes: NoteShape[] = ["cloud", "star", "tree", "candy", "note"];
const noteTilts = [-3, 2, -1.5, 3, -2.5, 1.5];
const maxNoteLength = 500;
const myNotesStorageKey = "guestbook-my-notes";

// One Apps Script endpoint serves both the guestbook and the interest form.
const formsEndpoint = process.env.NEXT_PUBLIC_GUESTBOOK_URL;

function toNoteColor(value?: string): NoteColor {
  return noteColors.includes(value as NoteColor) ? (value as NoteColor) : "cyan";
}

// Notes are translated server-side so each language page can show its own version.
function noteText(note: GuestbookMessage, language: Language) {
  return (language === "zh" ? note.messageZh : note.messageEn) || note.message;
}

function toNoteShape(value?: string): NoteShape {
  return noteShapes.includes(value as NoteShape) ? (value as NoteShape) : "cloud";
}

// Edit keys live only in this browser; without storage the visitor simply can't edit later.
function readMyNotes(): MyNote[] {
  try {
    const stored = JSON.parse(window.localStorage.getItem(myNotesStorageKey) ?? "[]");
    return Array.isArray(stored) ? stored.filter((note) => note?.id && note?.editKey) : [];
  } catch {
    return [];
  }
}

function writeMyNotes(notes: MyNote[]) {
  try {
    window.localStorage.setItem(myNotesStorageKey, JSON.stringify(notes));
  } catch {}
}

function NoteShapeArt({ shape }: { shape: NoteShape }) {
  const clipId = useId();
  return (
    <svg className="note-shape-art" viewBox="0 0 200 200" aria-hidden="true" focusable="false">
      {shape === "cloud" && (
        <g className="note-fill">
          <circle cx="62" cy="116" r="44" />
          <circle cx="104" cy="80" r="54" />
          <circle cx="150" cy="110" r="44" />
          <circle cx="100" cy="128" r="46" />
          <rect x="28" y="112" width="146" height="54" rx="27" />
        </g>
      )}
      {shape === "star" && (
        <polygon
          className="note-fill note-star"
          points="100.0,10.0 129.4,65.5 191.3,76.3 147.6,121.5 156.4,183.7 100.0,156.0 43.6,183.7 52.4,121.5 8.7,76.3 70.6,65.5"
        />
      )}
      {shape === "tree" && (
        <>
          <rect className="note-trunk" x="86" y="146" width="28" height="48" rx="5" />
          <g className="note-fill">
            <circle cx="100" cy="66" r="56" />
            <circle cx="58" cy="102" r="42" />
            <circle cx="142" cy="102" r="42" />
            <circle cx="100" cy="112" r="48" />
          </g>
        </>
      )}
      {shape === "candy" && (
        <>
          <defs>
            <clipPath id={clipId}>
              <rect x="44" y="56" width="112" height="88" rx="44" />
            </clipPath>
          </defs>
          <g className="note-fill">
            <polygon points="50,100 8,60 22,100 8,140" />
            <polygon points="150,100 192,60 178,100 192,140" />
            <rect x="44" y="56" width="112" height="88" rx="44" />
          </g>
          <g className="note-stripes" clipPath={`url(#${clipId})`}>
            <rect x="40" y="20" width="14" height="160" transform="rotate(30 100 100)" />
            <rect x="96" y="20" width="14" height="160" transform="rotate(30 100 100)" />
            <rect x="152" y="20" width="14" height="160" transform="rotate(30 100 100)" />
          </g>
        </>
      )}
      {shape === "note" && (
        <>
          <path className="note-fill" d="M14 14 H186 V156 L156 186 H14 Z" />
          <path className="note-fold" d="M186 156 L156 156 L156 186 Z" />
        </>
      )}
    </svg>
  );
}

type NoteSize = "s" | "m" | "l";
type NoteBadge = "pending" | "hidden" | "example";
type BoardItem = { note: GuestbookMessage; status?: NoteBadge };

// Labelled example notes keep the wall lively until enough real notes are approved;
// each approved note replaces one example, so they retire on their own.
const exampleNotesTarget = 5;
const exampleNotes: GuestbookMessage[] = [
  { id: "example-cloud", date: "", name: "Alex", shape: "cloud", color: "cyan", message: "Hello from Melbourne! Pick a shape, write a note, and pin it here.", messageEn: "Hello from Melbourne! Pick a shape, write a note, and pin it here.", messageZh: "来自墨尔本的问候！选个形状，写张便签，贴到这里吧。" },
  { id: "example-star", date: "", name: "小雨", shape: "star", color: "yellow", message: "你的网站好可爱，桌面风格太有创意了！", messageEn: "Your site is so cute. The desktop style is really creative!", messageZh: "你的网站好可爱，桌面风格太有创意了！" },
  { id: "example-tree", date: "", name: "Sam", shape: "tree", color: "mint", message: "Planting a little tree here. Come back and watch the wall grow!", messageEn: "Planting a little tree here. Come back and watch the wall grow!", messageZh: "在这里种一棵小树，常回来看看留言墙慢慢长大吧！" },
  { id: "example-candy", date: "", name: "Mia", shape: "candy", color: "pink", message: "Sweet site!", messageEn: "Sweet site!", messageZh: "好甜的网站！" },
  { id: "example-note", date: "", name: "Leo", shape: "note", color: "purple", message: "Just passing by and enjoyed reading about your pottery.", messageEn: "Just passing by and enjoyed reading about your pottery.", messageZh: "路过看看，很喜欢你写的陶艺故事。" },
];

// Phones get a compact board: smaller notes so a screen shows a 2×2 block with the next column peeking in.
const boardMetrics = {
  regular: { sizes: { s: 140, m: 180, l: 230 } as Record<NoteSize, number>, padding: 28, gap: 26, footer: 40, jitter: 1 },
  compact: { sizes: { s: 110, m: 128, l: 156 } as Record<NoteSize, number>, padding: 10, gap: 12, footer: 32, jitter: 0.4 },
};
const compactBoardWidth = 520;

// Longer notes get bigger shapes. Chinese characters take about twice the room of Latin ones.
function noteSize(text: string): NoteSize {
  const weight = Array.from(text).reduce((sum, char) => sum + (/[\u3000-\u9fff\uff00-\uffef]/.test(char) ? 2 : 1), 0);
  return weight <= 40 ? "s" : weight <= 140 ? "m" : "l";
}

// Fills columns top to bottom, then flows right, so a crowded board grows sideways and pans.
function layoutBoard(
  sizes: number[],
  height: number,
  minWidth: number,
  {
    padding: boardPadding,
    gap: boardGap,
    footer: noteFooterHeight,
    jitter,
  }: { padding: number; gap: number; footer: number; jitter: number },
) {
  const columns: { width: number; height: number; items: { index: number; size: number }[] }[] = [];
  sizes.forEach((size, index) => {
    const itemHeight = size + noteFooterHeight;
    let column = columns[columns.length - 1];
    if (!column || (column.items.length > 0 && column.height + boardGap + itemHeight > height - boardPadding * 2)) {
      column = { width: 0, height: 0, items: [] };
      columns.push(column);
    }
    column.height += (column.items.length ? boardGap : 0) + itemHeight;
    column.width = Math.max(column.width, size);
    column.items.push({ index, size });
  });

  const positions: { x: number; y: number }[] = [];
  let x = boardPadding;
  for (const column of columns) {
    let y = boardPadding + Math.max(0, (height - boardPadding * 2 - column.height) / 2);
    for (const { index, size } of column.items) {
      // A little deterministic jitter so the board looks hand-pinned rather than gridded.
      const jitterX = (((index * 37) % 19) - 9) * jitter;
      const jitterY = (((index * 53) % 11) - 5) * jitter;
      positions[index] = { x: x + (column.width - size) / 2 + jitterX, y: y + jitterY };
      y += size + noteFooterHeight + boardGap;
    }
    x += column.width + boardGap;
  }
  const contentWidth = x - boardGap + boardPadding;
  const offset = contentWidth < minWidth ? (minWidth - contentWidth) / 2 : 0;
  return {
    positions: positions.map((position) => ({ x: position.x + offset, y: position.y })),
    width: Math.max(contentWidth, minWidth),
  };
}

function GuestbookNote({
  note,
  index,
  language,
  status,
  size,
  width,
  position,
  onOpen,
}: {
  note: GuestbookMessage;
  index: number;
  language: Language;
  status?: NoteBadge;
  size: NoteSize;
  width: number;
  position: { x: number; y: number };
  onOpen: (opener: HTMLButtonElement) => void;
}) {
  const initial = Array.from(note.name.trim())[0]?.toUpperCase() ?? "?";
  return (
    <li
      className={`guestbook-note note-${toNoteColor(note.color)} shape-${toNoteShape(note.shape)} size-${size}${status && status !== "example" ? " is-pending" : ""}`}
      style={{
        "--tilt": `${noteTilts[index % noteTilts.length]}deg`,
        left: position.x,
        top: position.y,
        width,
        animationDelay: `${Math.min(index, 12) * 40}ms`,
      } as CSSProperties}
    >
      <button
        type="button"
        className="guestbook-note-shape"
        onClick={(event) => onOpen(event.currentTarget)}
        aria-label={tr(language, `Read the note from ${note.name}`, `查看 ${note.name} 的便签`)}
      >
        <NoteShapeArt shape={toNoteShape(note.shape)} />
        <span className="guestbook-note-text">{noteText(note, language)}</span>
      </button>
      {status && (
        <em className={`guestbook-pending-badge${status === "example" ? " is-example" : ""}`}>
          {status === "pending"
            ? tr(language, "Waiting for review", "审核中")
            : status === "hidden"
              ? tr(language, "Not shown publicly", "未公开")
              : tr(language, "Example", "示例")}
        </em>
      )}
      <footer>
        <span className="guestbook-avatar" aria-hidden="true">{initial}</span>
        <b>{note.name}</b>
        {note.date && <time dateTime={note.date}>{note.date}</time>}
      </footer>
    </li>
  );
}

function GuestbookBoard({
  items,
  language,
  placeholder,
  expanded,
  onToggleExpanded,
  onOpen,
}: {
  items: BoardItem[];
  language: Language;
  // Shown inside the board when there are no notes, so loading never changes the board's size.
  placeholder?: ReactNode;
  expanded: boolean;
  onToggleExpanded: () => void;
  onOpen: (note: GuestbookMessage, opener: HTMLButtonElement) => void;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ x: number; y: number; left: number; top: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);
  const [box, setBox] = useState({ width: 0, height: 0 });
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const observer = new ResizeObserver(([entry]) =>
      setBox({ width: entry.contentRect.width, height: entry.contentRect.height }),
    );
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  const compact = box.width > 0 && box.width < compactBoardWidth;
  const metrics = compact ? boardMetrics.compact : boardMetrics.regular;
  const sizes = items.map(({ note }) => noteSize(noteText(note, language)));
  const layout = box.height ? layoutBoard(sizes.map((size) => metrics.sizes[size]), box.height, box.width, metrics) : null;
  const overflowing = layout ? layout.width > box.width + 1 : false;

  // Mouse drag pans the board; touch keeps native swiping, which already pans an overflowing box.
  const endDrag = () => {
    if (dragRef.current?.moved) suppressClickRef.current = true;
    dragRef.current = null;
    setDragging(false);
  };

  return (
    <div className={`guestbook-board${expanded ? " is-expanded" : ""}${compact ? " is-compact" : ""}`}>
      <div className="guestbook-board-bar">
        <span className="guestbook-board-hint" aria-hidden={!overflowing}>
          {overflowing &&
            (compact
              ? tr(language, "Swipe for more →", "左右滑动查看更多 →")
              : tr(language, "Drag or swipe to see more notes", "拖动或滑动查看更多便签"))}
        </span>
        {(items.length > 0 || expanded) && (
          <button type="button" onClick={onToggleExpanded}>
            {expanded ? <X size={15} aria-hidden="true" /> : <Sparkles size={15} aria-hidden="true" />}
            {expanded
              ? tr(language, "Close full screen", "退出全屏")
              : compact
                ? tr(language, "Full screen", "全屏")
                : tr(language, "View full screen", "全屏查看")}
          </button>
        )}
      </div>
      <div
        ref={viewportRef}
        className={`guestbook-board-viewport${overflowing ? " can-drag" : ""}${dragging ? " is-dragging" : ""}`}
        role="region"
        tabIndex={0}
        aria-label={tr(language, "Guestbook notes", "留言便签墙")}
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse" || event.button !== 0 || !overflowing) return;
          const viewport = event.currentTarget;
          dragRef.current = { x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop, moved: false };
        }}
        onPointerMove={(event) => {
          const drag = dragRef.current;
          if (!drag) return;
          const dx = event.clientX - drag.x;
          const dy = event.clientY - drag.y;
          if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 5) {
            drag.moved = true;
            setDragging(true);
          }
          if (drag.moved) {
            event.currentTarget.scrollLeft = drag.left - dx;
            event.currentTarget.scrollTop = drag.top - dy;
          }
        }}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={(event) => {
          // A drag that ends on a note should not also open it.
          if (suppressClickRef.current) {
            suppressClickRef.current = false;
            event.stopPropagation();
            event.preventDefault();
          }
        }}
      >
        {items.length === 0 && placeholder}
        {layout && items.length > 0 && (
          <ul style={{ width: layout.width, height: box.height }}>
            {items.map(({ note, status }, index) => (
              <GuestbookNote
                key={note.id ?? `${note.date}-${note.name}-${index}`}
                note={note}
                index={index}
                language={language}
                status={status}
                size={sizes[index]}
                width={metrics.sizes[sizes[index]]}
                position={layout.positions[index]}
                onOpen={(opener) => onOpen(note, opener)}
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function Guestbook({ language }: { language: Language }) {
  const [messages, setMessages] = useState<GuestbookMessage[]>([]);
  const [myNotes, setMyNotes] = useState<MyNote[]>([]);
  const [statuses, setStatuses] = useState<Record<string, string>>({});
  const [loadState, setLoadState] = useState<"loading" | "ready" | "error">(formsEndpoint ? "loading" : "ready");
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "created" | "updated" | "deleted" | "missing" | "error" | "rate_limited" | "too_fast">("idle");
  const mountedAtRef = useRef(0);
  const [name, setName] = useState("");
  const [draft, setDraft] = useState("");
  const [color, setColor] = useState<NoteColor>("cyan");
  const [shape, setShape] = useState<NoteShape>("cloud");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [openNote, setOpenNote] = useState<GuestbookMessage | null>(null);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const prompts: [string, string][] = [
    [tr(language, "Say hi", "打个招呼"), tr(language, "Hi Yangyang! ", "阳阳你好！")],
    [tr(language, "We met at MAP", "在 MAP 认识"), tr(language, "We met at a Make AI Practical event. ", "我们在 Make AI Practical 活动上认识。")],
    [tr(language, "Workshop thoughts", "工作坊感想"), tr(language, "About the workshop: ", "关于工作坊：")],
    [tr(language, "Just passing by", "路过看看"), tr(language, "Just passing by and enjoyed your site. ", "路过逛逛，很喜欢你的网站。")],
  ];
  const colorLabels: Record<NoteColor, string> = {
    cyan: tr(language, "Sea blue", "海盐蓝"),
    mint: tr(language, "Mint green", "薄荷绿"),
    yellow: tr(language, "Sunny yellow", "阳光黄"),
    pink: tr(language, "Peach pink", "蜜桃粉"),
    purple: tr(language, "Lavender", "薰衣草紫"),
  };
  const shapeLabels: Record<NoteShape, string> = {
    cloud: tr(language, "Cloud", "云朵"),
    star: tr(language, "Star", "星星"),
    tree: tr(language, "Tree", "小树"),
    candy: tr(language, "Candy", "糖果"),
    note: tr(language, "Note", "便签"),
  };

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  useEffect(() => {
    if (!formsEndpoint) return;
    const stored = readMyNotes();
    const ids = stored.map((note) => note.id).join(",");
    let cancelled = false;
    fetch(ids ? `${formsEndpoint}?mine=${encodeURIComponent(ids)}` : formsEndpoint)
      .then((response) => response.json())
      .then((data: { ok: boolean; messages?: GuestbookMessage[]; mine?: Record<string, string> }) => {
        if (cancelled) return;
        if (!data.ok) throw new Error("Guestbook unavailable");
        // Forget notes the owner has since removed from the sheet.
        const kept = data.mine ? stored.filter((note) => note.id in data.mine!) : stored;
        if (kept.length !== stored.length) writeMyNotes(kept);
        setMyNotes(kept);
        setStatuses(data.mine ?? {});
        setMessages(data.messages ?? []);
        setLoadState("ready");
      })
      .catch(() => {
        if (cancelled) return;
        setMyNotes(stored);
        setLoadState("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const closeNote = useCallback(() => {
    setOpenNote(null);
    setConfirmingDelete(false);
    openerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!openNote) return;
    dialogRef.current?.focus();
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        closeNote();
      }
    };
    window.addEventListener("keydown", close, true);
    return () => window.removeEventListener("keydown", close, true);
  }, [openNote, closeNote]);

  useEffect(() => {
    if (!expanded || openNote) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setExpanded(false);
      }
    };
    window.addEventListener("keydown", close, true);
    return () => window.removeEventListener("keydown", close, true);
  }, [expanded, openNote]);

  const openBoardNote = (note: GuestbookMessage, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    setConfirmingDelete(false);
    setShowOriginal(false);
    setOpenNote(note);
  };

  const saveMyNotes = (notes: MyNote[]) => {
    setMyNotes(notes);
    writeMyNotes(notes);
  };

  const forgetNote = (id: string) => {
    saveMyNotes(myNotes.filter((note) => note.id !== id));
    setMessages((current) => current.filter((message) => message.id !== id));
  };

  const addPrompt = (starter: string) => {
    setDraft((current) => (current.trim() ? `${current.trimEnd()} ${starter}` : starter).slice(0, maxNoteLength));
    messageRef.current?.focus();
  };

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setDraft("");
  };

  const startEditing = (note: MyNote) => {
    setEditingId(note.id);
    setName(note.name);
    setDraft(note.message);
    setColor(toNoteColor(note.color));
    setShape(toNoteShape(note.shape));
    setSubmitState("idle");
    setOpenNote(null);
    setConfirmingDelete(false);
    formRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    messageRef.current?.focus({ preventScroll: true });
  };

  const post = async (body: Record<string, string>) => {
    // Form-encoded body keeps this a simple CORS request (no preflight), which Apps Script requires.
    // elapsedMs lets the backend turn away bots that submit the moment the page loads.
    const response = await fetch(formsEndpoint!, {
      method: "POST",
      body: new URLSearchParams({ ...body, language, elapsedMs: String(Date.now() - mountedAtRef.current) }),
    });
    return (await response.json()) as {
      ok: boolean;
      error?: string;
      id?: string;
      editKey?: string;
      date?: string;
      messageEn?: string;
      messageZh?: string;
    };
  };

  const submitMessage = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formsEndpoint) return;
    setSubmitState("submitting");
    const honeypot = String(new FormData(event.currentTarget).get("website") ?? "");
    const editing = editingId ? myNotes.find((note) => note.id === editingId) : undefined;
    try {
      const fields = { name, message: draft, color, shape, website: honeypot };
      const data = editing
        ? await post({ type: "guestbook_update", id: editing.id, editKey: editing.editKey, ...fields })
        : await post({ type: "guestbook", ...fields });
      if (!data.ok) {
        if (data.error === "not_found" && editing) {
          forgetNote(editing.id);
          resetForm();
          setSubmitState("missing");
        } else {
          setSubmitState(data.error === "rate_limited" || data.error === "too_fast" ? data.error : "error");
        }
        return;
      }
      const saved = { name: name.trim(), message: draft.trim(), messageEn: data.messageEn, messageZh: data.messageZh, color, shape };
      if (editing) {
        saveMyNotes(myNotes.map((note) => (note.id === editing.id ? { ...note, ...saved } : note)));
        setMessages((current) => current.filter((message) => message.id !== editing.id));
        setStatuses((current) => ({ ...current, [editing.id]: "Pending" }));
        setSubmitState("updated");
      } else if (data.id && data.editKey) {
        saveMyNotes([{ id: data.id, editKey: data.editKey, date: data.date ?? "", ...saved }, ...myNotes]);
        setStatuses((current) => ({ ...current, [data.id!]: "Pending" }));
        setSubmitState("created");
      } else {
        setSubmitState("created");
      }
      if (!editing) trackEvent("guestbook_note", { language });
      resetForm();
    } catch {
      setSubmitState("error");
    }
  };

  const deleteNote = async (note: MyNote) => {
    setSubmitState("submitting");
    try {
      const data = await post({ type: "guestbook_delete", id: note.id, editKey: note.editKey });
      if (!data.ok && data.error !== "not_found") {
        setSubmitState("error");
        return;
      }
      forgetNote(note.id);
      if (editingId === note.id) resetForm();
      setSubmitState(data.ok ? "deleted" : "missing");
      closeNote();
    } catch {
      setSubmitState("error");
    }
  };

  const myNotesById = new Map(myNotes.map((note) => [note.id, note]));
  const approvedIds = new Set(messages.map((message) => message.id).filter(Boolean));
  const myUnpublished = myNotes.filter((note) => !approvedIds.has(note.id));
  const wall: BoardItem[] = [
    ...myUnpublished.map((note) => ({ note, status: statuses[note.id] === "Hidden" ? ("hidden" as const) : ("pending" as const) })),
    ...messages.map((note) => ({ note })),
    ...exampleNotes
      .slice(0, Math.max(0, exampleNotesTarget - messages.length))
      .map((note) => ({ note, status: "example" as const })),
  ];
  const openOwnNote = openNote?.id ? myNotesById.get(openNote.id) : undefined;
  const disabled = !formsEndpoint;
  const busy = submitState === "submitting";

  return (
    <section className="guestbook-section" id="guestbook" aria-labelledby="guestbook-title">
      <header>
        <p className="page-pill">{tr(language, "Guestbook", "留言板")}</p>
        <h3 id="guestbook-title">{tr(language, "Stick a note on my wall", "在我的留言墙上贴张便签")}</h3>
        <p>{tr(language, "Say hello, share a thought, or tell me what brought you here. Pick a shape and colour and pin it up. Notes appear after a quick review, and you can edit or delete yours from this browser.", "打个招呼、分享想法，或告诉我你是怎么来到这里的。选个形状和颜色贴上去吧！便签审核后会出现在墙上，你也可以在这个浏览器里修改或删除自己的便签。")}</p>
      </header>
      <div className="guestbook-layout">
        <form ref={formRef} className={`guestbook-form note-${color}`} onSubmit={submitMessage}>
          <span className="guestbook-tape" aria-hidden="true" />
          {editingId && (
            <p className="guestbook-editing">
              <Pencil size={14} aria-hidden="true" />
              {tr(language, "Editing your note. Saving sends it back for review.", "正在修改你的便签，保存后会重新审核。")}
              <button type="button" onClick={() => { resetForm(); setSubmitState("idle"); }}>
                {tr(language, "Cancel", "取消")}
              </button>
            </p>
          )}
          <div className="guestbook-prompts" role="group" aria-label={tr(language, "Message ideas", "留言灵感")}>
            {prompts.map(([label, starter]) => (
              <button key={label} type="button" onClick={() => addPrompt(starter)} disabled={disabled}>
                {label}
              </button>
            ))}
          </div>
          <label className="guestbook-message-field">
            <span>{tr(language, "Your note", "便签内容")}</span>
            <textarea
              ref={messageRef}
              id="guestbook-message"
              name="message"
              required
              maxLength={maxNoteLength}
              rows={5}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              placeholder={tr(language, "Write something nice…", "写点什么吧……")}
              disabled={disabled}
            />
            <small aria-live="polite">{draft.length}/{maxNoteLength}</small>
          </label>
          <label className="guestbook-name-field">
            <span>{tr(language, "Signed", "署名")}</span>
            <input
              id="guestbook-name"
              name="name"
              type="text"
              required
              maxLength={40}
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={tr(language, "Your name", "你的名字")}
              disabled={disabled}
            />
          </label>
          <fieldset className="guestbook-shapes" disabled={disabled}>
            <legend>{tr(language, "Shape", "形状")}</legend>
            {noteShapes.map((option) => (
              <label key={option} title={shapeLabels[option]}>
                <input
                  type="radio"
                  name="shape"
                  value={option}
                  checked={shape === option}
                  onChange={() => setShape(option)}
                />
                <NoteShapeArt shape={option} />
                <span>{shapeLabels[option]}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="guestbook-colors" disabled={disabled}>
            <legend>{tr(language, "Colour", "颜色")}</legend>
            {noteColors.map((option) => (
              <label key={option} className={`note-${option}`} title={colorLabels[option]}>
                <input
                  type="radio"
                  name="color"
                  value={option}
                  checked={color === option}
                  onChange={() => setColor(option)}
                />
                <span className="visually-hidden">{colorLabels[option]}</span>
              </label>
            ))}
          </fieldset>
          <input className="guestbook-honeypot" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="guestbook-submit" type="submit" disabled={disabled || busy}>
            <Send size={16} aria-hidden="true" />
            {busy
              ? tr(language, "Saving…", "保存中…")
              : editingId
                ? tr(language, "Save changes", "保存修改")
                : tr(language, "Pin it to the wall", "贴到墙上")}
          </button>
          <p className="guestbook-status" role="status">
            {disabled && tr(language, "The guestbook is opening soon.", "留言板即将开放。")}
            {submitState === "created" && tr(language, "Pinned! Your note will join the wall once it has been reviewed.", "贴好啦！审核通过后，你的便签就会出现在墙上。")}
            {submitState === "updated" && tr(language, "Saved. Your updated note will be reviewed again.", "已保存！修改后的便签会重新审核。")}
            {submitState === "deleted" && tr(language, "Your note has been deleted.", "你的便签已删除。")}
            {submitState === "missing" && tr(language, "That note is no longer on the wall, so there is nothing to change.", "这张便签已经不在墙上了，无法修改。")}
            {submitState === "rate_limited" && tr(language, "Lots of notes right now. Please try again in a minute.", "当前留言较多，请稍后再试。")}
            {submitState === "too_fast" && tr(language, "That was quick! Please wait a few seconds and pin it again.", "贴得太快啦，请稍等几秒再试。")}
            {submitState === "error" && tr(language, "That didn’t go through. Please try again later.", "操作失败，请稍后再试。")}
          </p>
        </form>
        <div className="guestbook-wall" aria-live="polite">
          {!expanded && (
            <GuestbookBoard
              items={loadState === "loading" ? [] : wall}
              language={language}
              placeholder={
                loadState === "loading" ? (
                  <div className="guestbook-board-message is-loading">
                    <span className="guestbook-ghosts" aria-hidden="true">
                      <i /><i /><i />
                    </span>
                    {tr(language, "Collecting notes…", "正在收集便签…")}
                  </div>
                ) : loadState === "error" ? (
                  <div className="guestbook-board-message">
                    {tr(language, "The notes could not be loaded right now. Please refresh to try again.", "暂时无法加载便签，请刷新页面重试。")}
                  </div>
                ) : (
                  <div className="guestbook-board-message">
                    <MessageCircle aria-hidden="true" size={22} />
                    {tr(language, "The wall is still empty. Yours could be the first note!", "墙上还空空的，来贴第一张便签吧！")}
                  </div>
                )
              }
              expanded={false}
              onToggleExpanded={() => setExpanded(true)}
              onOpen={openBoardNote}
            />
          )}
          {expanded && (
            <p className="guestbook-empty">{tr(language, "The wall is open in full screen.", "便签墙正在全屏显示。")}</p>
          )}
        </div>
      </div>
      {/* Overlays are portalled to <body>: the animated desktop window would otherwise trap them. */}
      {expanded && createPortal(
        <div className="guestbook-board-layer">
          <GuestbookBoard
            items={wall}
            language={language}
            expanded
            onToggleExpanded={() => setExpanded(false)}
            onOpen={openBoardNote}
          />
        </div>,
        document.body,
      )}
      {openNote && createPortal(
        <div className="guestbook-dialog-layer">
          <button className="guestbook-dialog-backdrop" type="button" aria-label={tr(language, "Close note", "关闭便签")} onClick={closeNote} />
          <div
            ref={dialogRef}
            className={`guestbook-dialog note-${toNoteColor(openNote.color)}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="guestbook-dialog-title"
            tabIndex={-1}
          >
            <button className="guestbook-dialog-close" type="button" onClick={closeNote} aria-label={tr(language, "Close", "关闭")}>
              <X size={18} aria-hidden="true" />
            </button>
            <div className="guestbook-dialog-shape" aria-hidden="true">
              <NoteShapeArt shape={toNoteShape(openNote.shape)} />
            </div>
            <h4 id="guestbook-dialog-title">{tr(language, `From ${openNote.name}`, `来自 ${openNote.name}`)}</h4>
            {openNote.id?.startsWith("example-") && (
              <small className="guestbook-example-note">
                {tr(language, "An example note. Examples step aside as real notes arrive.", "这是一张示例便签，等真正的留言多起来就会退场。")}
              </small>
            )}
            {openNote.date && <time dateTime={openNote.date}>{openNote.date}</time>}
            <p>{showOriginal ? openNote.message : noteText(openNote, language)}</p>
            {noteText(openNote, language) !== openNote.message && (
              <button className="guestbook-original-toggle" type="button" onClick={() => setShowOriginal((value) => !value)}>
                {showOriginal ? tr(language, "Show translation", "查看译文") : tr(language, "Show original", "查看原文")}
              </button>
            )}
            {openOwnNote && (
              <div className="guestbook-dialog-actions">
                {confirmingDelete ? (
                  <>
                    <span>{tr(language, "Delete this note for good?", "确定要永久删除这张便签吗？")}</span>
                    <button type="button" className="danger" onClick={() => deleteNote(openOwnNote)} disabled={busy}>
                      <Trash2 size={15} aria-hidden="true" />
                      {tr(language, "Yes, delete", "确认删除")}
                    </button>
                    <button type="button" onClick={() => setConfirmingDelete(false)}>
                      {tr(language, "Keep it", "先不删")}
                    </button>
                  </>
                ) : (
                  <>
                    <button type="button" onClick={() => startEditing(openOwnNote)}>
                      <Pencil size={15} aria-hidden="true" />
                      {tr(language, "Edit", "修改")}
                    </button>
                    <button type="button" className="danger" onClick={() => setConfirmingDelete(true)}>
                      <Trash2 size={15} aria-hidden="true" />
                      {tr(language, "Delete", "删除")}
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>,
        document.body,
      )}
    </section>
  );
}

function LinkedInMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  );
}
function GitHubMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.23c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.39.97.1-.75.4-1.27.74-1.56-2.57-.29-5.27-1.28-5.27-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.75 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.71 5.38-5.29 5.67.42.36.79 1.06.79 2.14v3.05c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  );
}
function Contact({ language }: { language: Language }) {
  return <Links language={language} />;
}

function windowTitle(section: DesktopSection) {
  return {
    overview: "home.exe",
    about: "about.md",
    work: "data.lover",
    business: "business.build",
    community: "community.ai",
    fun: "fun.app",
    links: "links.url",
    contact: "contact.exe",
  }[section];
}
