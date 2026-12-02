load('config.js');

function execute() {
    return Response.success([
        {title: "Mới Cập Nhật", input: "/comic/newest", script: "gen.js"},
        {title: "Tất Cả", input: "/comic/all", script: "gen.js"},
        {title: "Mới Lên Kệ", input: "/comic/freshest", script: "gen.js"},
        {title: "Xem Nhiều", input: "/comic/hot", script: "gen.js"},
        {title: "Bảng Xếp Hạng", input: "/comic/rank", script: "rank.js"}
    ]);
}
