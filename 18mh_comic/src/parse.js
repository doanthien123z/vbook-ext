var IMG_PROXY = "https://dt123z-bypass.takiyasha123z.workers.dev/proxy?url=";
var UA ="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

function absUrl(u) {
    if (!u) return "";
    if (u.indexOf("//") === 0) return "https:" + u;
    if (u.indexOf("http") !== 0) return BASE_URL + (u.charAt(0) === "/" ? "" : "/") + u;
    return u;
}

function getDoc(url) {
    var response = fetch(absUrl(url), {
        headers: {
            "User-Agent": UA,
            "Referer": BASE_URL + "/"
        }
    });
    if (!response.ok) return null;
    return response.html();
}

function coverOf(img) {
    if (!img) return "";
    var c = img.attr("data-src") || img.attr("src");
    if (!c || c.indexOf("loading.svg") !== -1) return "";
    c = absUrl(c);
    if (/\/upload(_\d+)?\/upload\//.test(c)) c = IMG_PROXY + c;
    return c;
}

function nextOf(doc) {
    var a = doc.select("a[rel=next]").first();
    if (!a) a = doc.select("a.jm-pg__step--next").first();
    if (!a) return null;
    var href = a.attr("href");
    return href ? href : null;
}

function parseList(doc) {
    var data = [];
    var seen = {};

    function add(link, name, cover, parts) {
        if (!link || !name) return;
        if (link.indexOf("/comic/detail/") === -1) return;
        link = absUrl(link);
        if (seen[link]) return;
        seen[link] = true;
        data.push({
            name: name,
            link: link,
            cover: cover,
            description: parts.filter(function (p) { return p; }).join(" | "),
            host: BASE_URL
        });
    }

    doc.select("li.jm-card").forEach(function (e) {
        var a = e.select("a.jm-card__link").first() || e.select("a").first();
        if (!a) return;
        var img = e.select("img").first();
        var name = e.select(".jm-card__title").text().trim();
        if (!name && img) name = img.attr("alt");
        var cats = [];
        e.select(".jm-card__cat a").forEach(function (c) { cats.push(c.text().trim()); });
        add(a.attr("href"), name, coverOf(img), [
            cats.join(" · "),
            e.select(".jm-card__badge--status").text().trim(),
            e.select(".jm-publish-time").text().trim()
        ]);
    });

    doc.select("a.jm-rrow").forEach(function (e) {
        var img = e.select("img").first();
        var name = e.select(".jm-rrow__title").text().trim();
        if (!name && img) name = img.attr("alt");
        add(e.attr("href"), name, coverOf(img), [
            e.select(".jm-rrow__m").text().trim(),
            e.select(".jm-rrow__c").text().trim(),
            e.select(".jm-rrow__time").text().trim()
        ]);
    });

    return data;
}
