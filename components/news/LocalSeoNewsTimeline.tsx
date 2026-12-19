export type LocalSeoNewsUpdate = {
  date: string;
  status: string;
  title: string;
  summary: string;
  href: string;
  source: string;
  topics: string[];
  trending?: boolean;
  image: string;
  imageAlt: string;
  /** One clause for the hub's "In short" box. Entries without one stay out of it. */
  brief?: string;
  /** What a business should do now, shown when this is the newest entry. */
  action?: string;
};

/**
 * The hub's "In short" box, built from the log so its date and content can't
 * drift apart: the newest day's entries, then up to three older ones.
 */
export function localSeoNewsBrief(updates: LocalSeoNewsUpdate[]) {
  const shortDate = (date: string) =>
    new Date(`${date} 12:00:00 UTC`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
  const dated = updates
    .filter((u) => u.brief)
    .sort((a, b) => Date.parse(`${b.date} 12:00:00 UTC`) - Date.parse(`${a.date} 12:00:00 UTC`));
  if (dated.length === 0) return null;
  const newest = dated[0].date;
  return {
    asOf: newest,
    latest: dated.filter((u) => u.date === newest).map((u) => u.brief as string),
    earlier: dated.filter((u) => u.date !== newest).slice(0, 3).map((u) => `${u.brief} (${shortDate(u.date)})`),
    action: dated.find((u) => u.action)?.action,
  };
}

export const localSeoNewsUpdates: LocalSeoNewsUpdate[] = [
  {
    date: "December 18, 2026",
    status: "Confirmed",
    title: "Google's December 2026 core update finishes rolling out",
    summary:
      "Google marked the December 2026 broad core update complete on the Search Status Dashboard on December 18, after starting on December 2 (pre-announced November 24). Google said it focused on better understanding longer, more complex questions and improving personalized results. Compare Search Console data after the rollout settles rather than reacting during holiday traffic shifts.",
    href: "https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X",
    source: "Google Search Status Dashboard",
    topics: ["Local rankings", "AI search"],
    trending: true,
    image: "/images/about/founder-hands-on-strategy-desk.webp",
    imageAlt: "SEO strategist reviewing a local business search performance report at a desk",
    brief: "the December 2026 core update finished rolling out on December 18",
    action: "wait for post-rollout data to settle before making drastic site edits, and keep service and location pages fresh ahead of the pre-announced January 2027 core update.",
  },
  {
    date: "December 18, 2026",
    status: "Confirmed",
    title: "Google releases the Business Profile Reviews API (v1alpha)",
    summary:
      "Google launched a standalone Business Profile Reviews API (businessprofilereviews.googleapis.com, v1alpha) separate from legacy v4.9 methods. It adds a dedicated getReviewSummary endpoint, cross-location searchReviews, and simplified resource paths for reading reviews and managing replies. Early-access specs remain subject to change.",
    href: "https://developers.google.com/my-business/content/reviews-api",
    source: "Google Business Profile APIs",
    topics: ["Google Business Profile", "Reviews"],
    trending: true,
    image: "/images/local/google-business-profile-local-intent.webp",
    imageAlt: "A customer checking a local business listing on a phone outside a neighborhood storefront",
    brief: "Google launched the standalone Business Profile Reviews API (v1alpha)",
  },
  {
    date: "December 18, 2026",
    status: "Reported behavior",
    title: "Business logos appear next to Order Online links on Google Business Profiles",
    summary:
      "Search Engine Roundtable reports that Google can display a business's logo next to direct Order Online links inside local results and Google Business Profiles instead of a generic globe icon. Check your direct ordering link and ensure your site serves a clean square favicon.",
    href: "https://www.seroundtable.com/google-local-order-online-logo-links-42788.html",
    source: "Search Engine Roundtable",
    topics: ["Google Business Profile", "Google Maps"],
    image: "/images/news/local-business-owner-storefront.webp",
    imageAlt: "A local business owner standing outside a neighborhood storefront",
    brief: "business logos were reported appearing beside direct Order Online links",
  },
  {
    date: "December 17, 2026",
    status: "Google Help guidance",
    title: "Newly verified listings may take up to 30 days to show consistently",
    summary:
      "Search Engine Roundtable reports that Google's documentation now states a new or recently verified Business Profile can take up to 30 days to appear consistently in Google Search and Maps results. Allow a full month after verification before diagnosing a visibility problem.",
    href: "https://www.seroundtable.com/google-maps-listings-30-days-42780.html",
    source: "Search Engine Roundtable",
    topics: ["Google Business Profile", "Google Maps", "Local rankings"],
    image: "/images/case-studies/dolls-cleaning-local-van.webp",
    imageAlt: "A local home-service team beside its service van in a neighborhood",
    brief: "newly verified profiles may take up to 30 days to display consistently",
  },
  {
    date: "December 16, 2026",
    status: "Confirmed",
    title: "Google pre-announces the January 2027 core update with a freshness focus",
    summary:
      "Two days before completing the December rollout, Google pre-announced the January 2027 core update on the Search Status Dashboard. It applies globally across all languages and emphasizes freshness, particularly for longer, more complex questions.",
    href: "https://status.search.google.com/incidents/fU879N8NogSGvAqh2dqp",
    source: "Google Search Status Dashboard",
    topics: ["Local rankings", "AI search"],
    trending: true,
    image: "/images/about/founder-hands-on-strategy-desk.webp",
    imageAlt: "SEO strategist reviewing a local business search performance report at a desk",
    brief: "Google pre-announced the January 2027 core update focused on freshness",
  },
  {
    date: "December 9, 2026",
    status: "Confirmed",
    title: "December 2026 spam update concludes after roughly one day",
    summary:
      "Google's fifth confirmed spam update of 2026 began December 8 and concluded December 9 on the Search Status Dashboard, overlapping with the December core update. Review location and service pages for doorway or scaled thin content violations if organic traffic dropped during that window.",
    href: "/resources/news/google-december-2026-spam-update-local-seo",
    source: "SearchPrex analysis & Google Search Status Dashboard",
    topics: ["Local rankings"],
    image: "/images/audiences/local-contractor-garage.webp",
    imageAlt: "A local service business owner reviewing work details with his team",
    brief: "the December 2026 spam update finished rolling out on December 9",
  },
  {
    date: "December 3, 2026",
    status: "Confirmed",
    title: "Google adds Messenger chat and booking-partner controls to Business Profiles",
    summary:
      "Google's December Small Business Bulletin says businesses can add Facebook Messenger as a direct chat option and manage or opt out of appointment and dining-reservation booking partners from the profile dashboard. Availability varies by region and profile.",
    href: "https://support.google.com/business/thread/480040343/google-small-business-bulletin-%E2%9C%A8-2026-profile-updates-you-might-have-missed",
    source: "Google Business Profile Community",
    topics: ["Google Business Profile"],
    image: "/images/news/local-business-owner-storefront.webp",
    imageAlt: "A local business owner standing outside a neighborhood storefront",
    brief: "Google added Messenger chat and booking-partner controls",
  },
  {
    date: "November 24, 2026",
    status: "Confirmed",
    title: "Google simplifies Business Profile appeals into a single form",
    summary:
      "Search Engine Roundtable reports that Google replaced the multi-step Business Profile appeals workflow with a single form, making suspension and reinstatement submissions faster and simpler. Compile all supporting documentation before submitting because the one-appeal policy remains strict.",
    href: "https://www.seroundtable.com/google-business-profiles-appeals-form-simplified-42593.html",
    source: "Search Engine Roundtable",
    topics: ["Google Business Profile"],
    trending: true,
    image: "/images/locations/cleveland-law-consultation.webp",
    imageAlt: "Local business professionals reviewing customer information together",
    brief: "Google simplified Business Profile appeals into a single form",
  },
  {
    date: "November 24, 2026",
    status: "Confirmed",
    title: "November 2026 core update finishes rolling out after 14 days",
    summary:
      "Google confirmed on the Search Status Dashboard that the November 2026 core update ran globally from November 10 to November 24. Local businesses were reassessed inside this broad update alongside organic web pages.",
    href: "https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc",
    source: "Google Search Status Dashboard",
    topics: ["Local rankings"],
    image: "/images/about/founder-hands-on-strategy-desk.webp",
    imageAlt: "SEO strategist reviewing a local business search performance report at a desk",
    brief: "the November 2026 core update concluded on November 24",
  },
  {
    date: "November 9, 2026",
    status: "Reported behavior",
    title: "Book Online buttons are appearing on some Business Profiles without owner setup",
    summary:
      "Search Engine Roundtable reports that some profiles now show a Book Online button the owner did not add. Local SEOs found that some of these links return a 500 error when the business has no booking software. Google has not commented. Open your profile in Search, click the button, and fix or remove a link that fails.",
    href: "https://www.seroundtable.com/google-business-profiles-adding-booking-links-42477.html",
    source: "Search Engine Roundtable",
    topics: ["Google Business Profile", "Google Maps"],
    trending: true,
    image: "/images/case-studies/dolls-cleaning-local-van.webp",
    imageAlt: "A local home-service team beside its service van in a neighborhood",
    brief: "Book Online buttons were seen on some Business Profiles without owner setup, and some links fail",
    action: "open your profile in Search, click any Book Online button, and fix or remove a link that fails.",
  },
  {
    date: "November 6, 2026",
    status: "Confirmed",
    title: "Gemini's Business Profile tools are rolling out to Workspace accounts",
    summary:
      "Google's Small Business Bulletin says owners can link a verified profile through Gemini with a Workspace email, once an admin enables Gemini. Search Engine Journal notes that Google's help page still said, on November 6, that work accounts were not supported, so access may not have reached everyone. There is no ranking effect in the announcement.",
    href: "https://www.searchenginejournal.com/google-gemini-business-profile-workspace-2/596120/",
    source: "Search Engine Journal",
    topics: ["Google Business Profile"],
    image: "/images/about/founder-hands-on-strategy-desk.webp",
    imageAlt: "SEO strategist reviewing a local business search performance report at a desk",
    brief: "Gemini's Business Profile tools began reaching Workspace accounts",
  },
  {
    date: "November 6, 2026",
    status: "Confirmed",
    title: "Google Maps adds a Message button beside Call on Android and iOS",
    summary:
      "Search Engine Roundtable reports that Lisa Landsman shared the change in the Google Business Help Forums. Messages can route to channels such as WhatsApp or SMS, depending on what the business has linked. The report does not mention a ranking effect. Check which channel your profile uses and who answers it.",
    href: "https://www.seroundtable.com/google-maps-messaging-android-ios-42472.html",
    source: "Search Engine Roundtable",
    topics: ["Google Maps", "Google Business Profile"],
    trending: true,
    image: "/images/local/google-business-profile-local-intent.webp",
    imageAlt: "A customer checking a local business listing on a phone outside a neighborhood storefront",
    brief: "Google Maps now shows a Message button beside Call on Android and iOS",
    action: "check which messaging channel your profile uses, and who answers it.",
  },
  {
    date: "November 6, 2026",
    status: "Confirmed",
    title: "Google publishes a help document for managing offers on Business Profiles",
    summary:
      "The document explains how offers can appear on a profile in Search, including offers from authorized third parties. To remove a wrong third-party offer, contact Business Profile Support; the provider then has 5 business days to take it down. Google says the feature is only in select regions and languages.",
    href: "https://support.google.com/business/answer/18888417?hl=en",
    source: "Google Business Profile Help",
    topics: ["Google Business Profile"],
    trending: true,
    image: "/images/news/local-business-owner-storefront.webp",
    imageAlt: "A local business owner standing outside a neighborhood storefront",
    brief: "Google published a help document on managing offers",
  },
  {
    date: "October 29, 2026",
    status: "Confirmed",
    title: "Google opens invite-only AI-powered messaging pilot for Business Profiles",
    summary:
      "Google's community activation guide and Search Engine Roundtable describe an invite-only AI messaging pilot over RCS for select categories and regions. Activation requires separate business confirmation including Privacy Policy/Terms links and a Federal EIN or equivalent ID. Owners can take over chats manually at any time.",
    href: "https://www.seroundtable.com/google-business-profiles-ai-powered-messaging-42419.html",
    source: "Search Engine Roundtable",
    topics: ["Google Business Profile", "AI search"],
    image: "/images/local/google-business-profile-local-intent.webp",
    imageAlt: "A customer checking a local business listing on a phone outside a neighborhood storefront",
    brief: "Google opened an invite-only AI-powered messaging pilot for Business Profiles",
  },
  {
    date: "October 23, 2026",
    status: "Reported test",
    title: "Google is testing expanded Business Profile performance reports",
    summary:
      "Search Engine Roundtable reports that some profiles are seeing more detailed sections for engagement, reviews, audience and search trends. Google has not announced a general rollout. If the report appears in your account, compare its figures with your existing baseline before changing your reporting routine.",
    href: "https://www.seroundtable.com/google-business-profiles-new-performance-reports-42367.html",
    source: "Search Engine Roundtable",
    topics: ["Google Business Profile", "Local rankings"],
    trending: true,
    image: "/images/about/founder-hands-on-strategy-desk.webp",
    imageAlt: "SEO strategist reviewing a local business search performance report at a desk",
    brief: "Google was reported testing expanded performance reports",
  },
  {
    date: "October 22, 2026",
    status: "Reported test",
    brief: "a new local panel layout was seen in testing",
    title: "Google is testing a different local panel layout",
    summary:
      "The observed design swaps the position of business photos and key profile details. The report does not establish a ranking or conversion effect, so check how your own profile appears on desktop and mobile rather than changing assets based on the test alone.",
    href: "https://www.seroundtable.com/google-local-panel-layout-42356.html",
    source: "Search Engine Roundtable",
    topics: ["Google Maps", "Google Business Profile"],
    trending: true,
    image: "/images/local/google-business-profile-local-intent.webp",
    imageAlt: "A customer checking a local business listing on a phone outside a neighborhood storefront",
  },
  {
    date: "October 19, 2026",
    status: "Reported test",
    brief: "Posts were seen higher in some panels",
    title: "Google Posts may appear higher in some local panels",
    summary:
      "Local-search observers report that the Posts section has moved up and down in some panels. This is an interface observation, not a confirmed rollout or ranking change. Keep profile posts current for customers, but do not expect posting alone to improve local rankings.",
    href: "https://www.seroundtable.com/google-posts-higher-42319.html",
    source: "Search Engine Roundtable",
    topics: ["Google Business Profile", "Local rankings"],
    trending: true,
    image: "/images/case-studies/dolls-cleaning-local-van.webp",
    imageAlt: "A local home-service team beside its service van in a neighborhood",
  },
  {
    date: "September 30, 2026",
    status: "Reported behavior",
    title: "Some Maps users are prompted to sign in to read all reviews",
    summary:
      "The behavior has been reported by users, but Google has not confirmed a broad change. There is no evidence that it changes local ranking. Test your profile signed in and out, and continue asking all customers for honest reviews without incentives.",
    href: "/resources/news/google-maps-sign-in-to-read-reviews",
    source: "SearchPrex update and its linked source",
    topics: ["Google Maps", "Reviews"],
    trending: true,
    image: "/images/audiences/local-contractor-garage.webp",
    imageAlt: "A local service business owner reviewing work details with his team",
  },
  {
    date: "September 23, 2026",
    status: "Google Help guidance",
    title: "Certain suggested profile edits have a four-day review window",
    summary:
      "Google's current help documentation says that when an edit requires review, owners may have four days to accept or reject it. If there is no response, Google may publish it when public information supports the change. Check profile notifications and keep your website details accurate.",
    href: "https://support.google.com/business/answer/3480441?hl=en",
    source: "Google Business Profile Help",
    topics: ["Google Business Profile"],
    image: "/images/audiences/local-contractor-garage.webp",
    imageAlt: "A local service business owner reviewing work details with his team",
  },
  {
    date: "September 14, 2026",
    status: "Documented feature · limited availability",
    title: "Business Profiles can show information collected by Google",
    summary:
      "Google's help page describes a Collected info area for details gathered through automated calls, texts or WhatsApp. Availability is limited by region, language and business category. If it is available in your profile, review the details and remove anything inaccurate.",
    href: "https://support.google.com/business/answer/3039617?hl=en-en",
    source: "Google Business Profile Help",
    topics: ["Google Business Profile", "Local rankings"],
    image: "/images/locations/cleveland-law-consultation.webp",
    imageAlt: "Local business professionals reviewing customer information together",
  },
];

export default function LocalSeoNewsTimeline() {
  const twoDaysAgo = new Date();
  twoDaysAgo.setHours(0, 0, 0, 0);
  twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
  const recentUpdates = localSeoNewsUpdates.filter((update) => new Date(update.date).getTime() >= twoDaysAgo.getTime());

  return (
    <section
      aria-labelledby="local-seo-news-timeline"
      className="mb-10 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-7"
    >
      <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">
        Updated {localSeoNewsUpdates[0]?.date ?? "December 18, 2026"} · Sources checked
      </p>
      <h2
        id="local-seo-news-timeline"
        className="mb-3 text-2xl font-bold leading-tight text-slate-950 sm:text-3xl"
      >
        Latest Local SEO News and Google Business Profile Updates
      </h2>
      <p className="mb-6 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
        Follow local search news and recent Local SEO changes, separated into
        documented guidance and reported tests. A layout test is not proof of a
        ranking change; verify changes in your own Business Profile and
        performance data.
      </p>

      <section aria-labelledby="local-seo-last-two-days" className="mb-6 rounded-xl border border-emerald-100 bg-white p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h3 id="local-seo-last-two-days" className="text-base font-bold text-slate-950">Local SEO updates from the past two days</h3>
          <span className="text-xs font-medium text-slate-500">Dated, sourced updates</span>
        </div>
        {recentUpdates.length ? (
          <ul className="space-y-3">
            {recentUpdates.map((update) => (
              <li key={`recent-${update.title}`} className="border-t border-slate-100 pt-3 first:border-0 first:pt-0">
                <p className="text-xs font-medium text-slate-500">{update.date} · {update.status}</p>
                <p className="mt-1 text-sm font-semibold leading-5 text-slate-900">{update.title}</p>
                <a href={update.href} target={update.href.startsWith("http") ? "_blank" : undefined} rel={update.href.startsWith("http") ? "noopener noreferrer" : undefined} className="mt-1 inline-block text-xs font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4">Read source: {update.source}</a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm leading-6 text-slate-600">No source-checked local search changes have been logged in the past two days. The full dated update log follows.</p>
        )}
      </section>

      <ol className="space-y-4">
        {localSeoNewsUpdates.map((update) => (
          <li
            key={update.title}
            className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5"
          >
            <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-slate-500">
              <time>{update.date}</time>
              <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-emerald-800">
                {update.status}
              </span>
            </div>
            <h3 className="mb-2 text-lg font-bold leading-snug text-slate-900">
              {update.title}
            </h3>
            <p className="mb-3 text-sm leading-6 text-slate-600">
              {update.summary}
            </p>
            <a
              href={update.href}
              target={update.href.startsWith("http") ? "_blank" : undefined}
              rel={update.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="text-sm font-semibold text-emerald-800 underline decoration-emerald-300 underline-offset-4 hover:text-emerald-950"
            >
              Source: {update.source}
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
