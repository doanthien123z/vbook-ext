load('config.js');
load('parse.js');

function execute(key, page) {
    var target = page ? page : "/comic/search/" + encodeURIComponent(key);
    var doc = getDoc(target);
    if (!doc) return null;
    var data = parseList(doc);
    var next = data.length > 0 ? nextOf(doc) : null;
    return Response.success(data, next);
}
