// Tiny page translator. The page's HTML is the English text; window.I18N holds the other languages,
// keyed like the [data-i18n] attributes. Picks ?lang=, then the browser's languages, then English.
(function () {
    const dict = window.I18N || {};
    const langs = ["en", ...Object.keys(dict)];
    const asked = new URLSearchParams(location.search).get("lang");
    const lang = [asked, ...navigator.languages.map((l) => l.slice(0, 2))].find((l) => langs.includes(l)) || "en";
    const t = dict[lang];

    document.documentElement.lang = lang;
    if (t) {
        // Values come from the page's own dictionary, never from the visitor, so innerHTML is safe here.
        document.querySelectorAll("[data-i18n]").forEach((el) => {
            if (t[el.dataset.i18n] != null) el.innerHTML = t[el.dataset.i18n];
        });
        document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
            for (const pair of el.dataset.i18nAttr.split(" ")) {
                const [attr, key] = pair.split(":");
                if (t[key] != null) el.setAttribute(attr, t[key]);
            }
        });
        if (t.title) document.title = t.title;
    }

    // Language picker: switching keeps the rest of the query (?app=…).
    const NAMES = { en: "English", de: "Deutsch", fr: "Français", es: "Español", it: "Italiano" };
    document.querySelectorAll("[data-lang-switch]").forEach((box) => {
        const select = document.createElement("select");
        select.setAttribute("aria-label", box.getAttribute("aria-label") || "Language");
        for (const code of langs) select.append(new Option(NAMES[code] || code, code, false, code === lang));
        select.addEventListener("change", () => {
            const url = new URL(location.href);
            url.searchParams.set("lang", select.value);
            location.href = url.pathname + url.search;
        });
        box.append(select);
    });

    // Links between translated pages carry the language along.
    if (lang !== "en") {
        document.querySelectorAll("a[data-keep-lang]").forEach((a) => {
            const url = new URL(a.href, location.href);
            url.searchParams.set("lang", lang);
            a.href = url.pathname + url.search;
        });
    }

    window.I18N_LANG = lang;
})();
