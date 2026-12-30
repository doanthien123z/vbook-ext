load('config.js');

var UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

function fixUrl(u) {
    u = String(u).trim();
    if (u.indexOf("//") === 0) return "https://" + u.replace(/^\/+/, "");
    if (u.indexOf("/") === 0) return BASE_URL + u;
    return u.replace(/^http:\/\//i, "https://");
}

// Đọc mReader.initData: trả link dạng thường và cho biết còn phần mã hóa (p_enc) không
function readItem(text) {
    var result = { urls: [], encrypted: /"p_enc"\s*:\s*\[\s*\[/.test(text) };
    var block = text.match(/"page_url"\s*:\s*\[([\s\S]*?)\]/);
    if (!block) return result;
    var re = /"((?:\\.|[^"\\])*)"/g, m;
    while ((m = re.exec(block[1])) !== null) {
        var u = m[1].replace(/\\\//g, "/").replace(/\\u0026/g, "&").replace(/&amp;/g, "&");
        if (u) result.urls.push(fixUrl(u));
    }
    return result;
}

// Cho JS của trang tự giải mã p_enc, rồi lấy window.reader.getState().urls
function readByBrowser(slideUrl, minCount) {
    var urls = [];
    var browser = Engine.newBrowser();
    try {
        browser.setUserAgent(UA);
        browser.launch(slideUrl, 20000);
        var js = "(function(){try{var u=window.reader.getState().urls;" +
            "var el=document.getElementById('vb-urls')||document.body.appendChild(document.createElement('div'));" +
            "el.id='vb-urls';el.textContent=JSON.stringify(u);}catch(e){}})()";
        for (var i = 0; i < 15; i++) {
            browser.callJs(js, 1000);
            var el = browser.html().select("#vb-urls");
            var json = el ? el.text() : "";
            if (json) {
                var list = JSON.parse(json);
                if (list.length > minCount) {
                    for (var j = 0; j < list.length; j++) {
                        if (list[j]) urls.push(fixUrl(list[j]));
                    }
                    break;
                }
            }
        }
    } finally {
        browser.close();
    }
    return urls;
}

function execute(url) {
    var aidMatch = url.match(/aid-(\d+)/);
    if (!aidMatch) return Response.error("Không tìm thấy ID chương");
    var aid = aidMatch[1];
    var sidMatch = url.match(/sid-(\d+)/);
    var slideUrl = BASE_URL + "/photos-slide-aid-" + aid + (sidMatch ? "-sid-" + sidMatch[1] : "") + ".html";

    var res = fetch(BASE_URL + "/photos-item-aid-" + aid + ".html", {
        headers: { "User-Agent": UA, "Referer": slideUrl }
    });
    if (!res.ok) return Response.error("Không tải được danh sách ảnh, status=" + res.status);

    var item = readItem(res.text());
    if (!item.encrypted && item.urls.length > 0) return Response.success(item.urls);

    var all = readByBrowser(slideUrl, item.urls.length);
    if (all.length > 0) return Response.success(all);

    return Response.error("Chỉ đọc được " + item.urls.length + " ảnh, trình duyệt không lấy được phần còn lại (aid=" + aid + ")");
}
