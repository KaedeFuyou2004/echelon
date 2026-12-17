// ==UserScript==
// @name			Echelon :: Findbar
// @description 	Fix fake outer border border radius behavior
// @author			Travis
// @include			main
// ==/UserScript==

{
    var { waitForElement } = ChromeUtils.importESModule("chrome://modules/content/EchelonUtils.sys.mjs");
    waitForElement = waitForElement.bind(window);

    let urlbar = null;

    function onFindBarVisibility(list)
    {
        if (urlbar.hasAttribute("hidden"))
        {
            document.getElementById("browser").removeAttribute("findbar-focused");
        }
        else
        {
            document.getElementById("browser").setAttribute("findbar-focused", "true");
        }
    }

    waitForElement(".browserContainer > findbar").then(e => {
        urlbar = e;
        let observer = new MutationObserver(onFindBarVisibility);
        observer.observe(e, { attributes: true, attributeFilter: ["hidden"] });
    });
}
