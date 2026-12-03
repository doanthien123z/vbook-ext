var BASE_URL = "https://18mh.net";
try {
    if (CONFIG_URL) BASE_URL = CONFIG_URL;
} catch (error) {
}

var IMG_PROXY = "https://dt123z-bypass.takiyasha123z.workers.dev/proxy?url=";
function imgUrl(u) {
    if (!u || u.indexOf("loading.svg") !== -1) return "";
    if (u.indexOf("//") === 0) u = "https:" + u;
    else if (u.indexOf("http") !== 0) u = BASE_URL + (u.charAt(0) === "/" ? "" : "/") + u;
    if (/\/upload(_\d+)?\/upload\//.test(u)) u = IMG_PROXY + u;
    return u;
}
