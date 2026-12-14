(() => {
    const scriptElement = document.currentScript;
    const siteRoot = new URL("./", scriptElement.src);
    const searchDataUrl = new URL("database/_searchdb.json", siteRoot);

    const form = document.querySelector("#search-form");
    const input = document.querySelector("#search-query");
    const status = document.querySelector("#search-status");
    const results = document.querySelector("#search-results");

    if (!form || !input || !status || !results) return;

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const query = input.value.trim().toLocaleLowerCase("ja");
        results.replaceChildren();
        status.textContent = "";

        if (!query) {
            status.textContent = "検索する言葉を入力してください。";
            return;
        }

        try {
           console.log("検索データURL:", searchDataUrl.href);
const response = await fetch(searchDataUrl);

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${searchDataUrl.href}`);
            }

            const pages = await response.json();
            const matches = pages.filter((page) =>
                `${page.title} ${page.keywords ?? ""}`
                    .toLocaleLowerCase("ja")
                    .includes(query)
            );

            if (matches.length === 0) {
                status.textContent = "該当するマニュアルはありません。";
                return;
            }

            status.textContent = `${matches.length}件見つかりました。`;

            for (const page of matches) {
                const item = document.createElement("li");
                const link = document.createElement("a");

                link.href = new URL(page.url, siteRoot).href;
                link.textContent = page.title;
                item.append(link);
                results.append(item);
            }
        } catch (error) {
            console.error("検索エラー:", error);
            status.textContent = "検索データを読み込めませんでした。";
        }
    });
})();
