var BASE_URL = "https://18mh.net";
try {
    if (CONFIG_URL) BASE_URL = CONFIG_URL;
} catch (error) {
}

var IMG_PROXY = "https://dt123z-bypass2.takiyasha123z.workers.dev/proxy?url=";

function imgUrl(u) {
    if (!u || u.indexOf("loading.svg") !== -1) return "";
    u = String(u).trim();
    if (u.indexOf(IMG_PROXY) === 0) return u;
    if (u.indexOf("//") === 0) u = "https:" + u;
    else if (u.indexOf("http") !== 0) u = BASE_URL + (u.charAt(0) === "/" ? "" : "/") + u;

    if (u.indexOf("/static/") === -1 && (/\.bnc([?#]|$)/i.test(u) || /\/upload/i.test(u))) {
        return IMG_PROXY + encodeURIComponent(u);
    }
    return u;
}