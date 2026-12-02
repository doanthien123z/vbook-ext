load('config.js');
load('parse.js');

function execute(url) {
    var doc = getDoc(url);
    if (!doc) return null;
    var data = [];
    doc.select("a.jm-dt-ch").forEach(function (e) {
        var link = e.attr("href");
        if (!link) return;
        var no = e.select(".jm-dt-ch__no").text().trim();
        var title = e.select(".jm-dt-ch__t").text().trim();
        var name = (title && title !== no) ? (no + " " + title).trim() : no;
        if (!name) name = e.text().trim();
        data.push({
            name: name,
            url: absUrl(link),
            host: BASE_URL
        });
    });
    return Response.success(data);
}
