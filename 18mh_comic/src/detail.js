load('config.js');
load('parse.js');

function execute(url) {
    url = absUrl(url.replace(/\/$/, ""));
    var doc = getDoc(url);
    if (!doc) return null;

    var name = doc.select(".jm-dt-title").text().trim();
    if (!name) name = doc.select('meta[property="og:title"]').attr("content").split("|")[0].trim();

    var cover = coverOf(doc.select(".jm-dt-cover__img").first());

    var author = "Unknown";
    var authorEl = doc.select('.jm-dt-meta a[href*="/author/"]').first();
    if (authorEl) author = authorEl.text().trim();

    var cats = [];
    doc.select(".jm-dt-meta a[href*=/comic/all/]").forEach(function (a) {
        if (a.attr("href").indexOf("/author/") === -1) cats.push(a.text().trim());
    });

    var status = doc.select(".jm-dt-pill--st").text().trim();
    var ongoing = status.indexOf("完结") === -1;

    var updated = "";
    doc.select(".jm-dt-meta span").forEach(function (s) {
        var t = s.text().trim();
        if (t.indexOf("更新") !== -1) updated = t;
    });

    var chapCount = doc.select(".jm-dt-tabn").first();
    var chapters = chapCount ? chapCount.text().trim() : "";
    if (!chapters) chapters = doc.select("a.jm-dt-ch").size() + "";

    var description = doc.select(".jm-dt-desc__p").html();
    if (!description) description = doc.select('meta[property="og:description"]').attr("content");
    if (description) description = description.replace(/<br\s*\/?>/gi, "\n").trim();

    var genres = [];
    var tagNames = [];
    doc.select(".jm-dt-meta a[href*=/comic/all/]").forEach(function (a) {
        var href = a.attr("href");
        if (href.indexOf("/author/") !== -1) return;
        genres.push({title: a.text().trim(), input: href, script: "gen.js"});
    });
    doc.select("a.jm-dt-chip").forEach(function (a) {
        var t = a.text().trim();
        var href = a.attr("href");
        if (!t || !href) return;
        tagNames.push(t);
        genres.push({title: t, input: href, script: "gen.js"});
    });

    var detailHtml = "Tên: " + name +
        "<br>Tác giả: " + author +
        "<br>Thể loại: " + cats.join(", ") + (status ? " (" + status + ")" : "") +
        "<br>Số chương: " + chapters +
        (updated ? "<br>Cập nhật: " + updated : "") +
        (tagNames.length > 0 ? "<br>Nhãn: " + tagNames.join(", ") : "");

    return Response.success({
        name: name,
        cover: cover,
        author: author,
        description: description,
        detail: detailHtml,
        ongoing: ongoing,
        genres: genres,
        host: BASE_URL
    });
}
