load('config.js');
load('parse.js');

function execute(url, page) {
    var doc = getDoc(url || "/comic/rank");
    if (!doc) return null;

    var panel = doc.select(".jm-rp-panel").first();
    if (!panel) panel = doc;

    var items = [];

    function push(e, no, nameSel, subSel, hotSel, statusSel) {
        var link = e.attr("href");
        var img = e.select("img").first();
        var name = e.select(nameSel).text().trim();
        if (!name && img) name = img.attr("alt");
        if (!link || !name) return;
        var parts = [];
        var sub = e.select(subSel).text().trim();
        var status = statusSel ? e.select(statusSel).text().trim() : "";
        var hot = e.select(hotSel).text().trim();
        if (sub) parts.push(sub);
        if (status && sub.indexOf(status) === -1) parts.push(status);
        if (hot) parts.push(hot);
        items.push({
            no: parseInt(no) || 999,
            data: {
                name: name,
                link: absUrl(link),
                cover: coverOf(img),
                description: "#" + no + (parts.length ? " | " + parts.join(" | ") : ""),
                host: BASE_URL
            }
        });
    }

    panel.select("a.jm-rp-stand").forEach(function (e) {
        push(e, e.select(".jm-rp-big").text().trim(), ".jm-rp-stitle", ".jm-rp-ssub", ".jm-rp-hot", ".jm-rp-status");
    });

    panel.select("a.jm-rkrow").forEach(function (e) {
        push(e, e.select(".jm-rkrow__no").text().trim(), ".jm-rkrow__title", ".jm-rkrow__sub", ".jm-rkrow__hot", "");
    });

    items.sort(function (a, b) { return a.no - b.no; });
    return Response.success(items.map(function (x) { return x.data; }), null);
}
