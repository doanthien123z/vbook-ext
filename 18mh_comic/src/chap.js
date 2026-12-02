load('config.js');
load('parse.js');

function execute(url) {
    var doc = getDoc(url);
    if (!doc) return null;
    var elems = doc.select("section.jm-rd-pages img");
    if (elems.size() === 0) elems = doc.select(".jm-rd-stage img");
    var data = [];
    elems.forEach(function (e) {
        var img = coverOf(e);
        if (img) data.push(img);
    });
    return Response.success(data);
}
