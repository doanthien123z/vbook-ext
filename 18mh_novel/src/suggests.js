load('config.js');
load('parse.js');

function execute(url) {
    if (url.indexOf("http") !== 0) url = BASE_URL + url;
    var response = fetch(url);
    if (!response.ok) return null;
    var doc = response.html();
    var self = url.replace(/^https?:\/\/[^\/]+/, "").replace(/\/$/, "");
    var data = parseList(doc).filter(function (item) {
        var link = item.link.replace(/^https?:\/\/[^\/]+/, "").replace(/\/$/, "");
        return link !== self;
    });
    return Response.success(data);
}
