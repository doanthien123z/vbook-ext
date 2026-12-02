load('config.js');
load('parse.js');

function execute(url, page) {
    var target = page ? page : url;
    var doc = getDoc(target);
    if (!doc) return null;
    var data = parseList(doc);
    var next = data.length > 0 ? nextOf(doc) : null;
    return Response.success(data, next);
}
