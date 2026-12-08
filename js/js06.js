 // event : 브라우저에서 특정 상황 발생
        // on ~
        // click, dbclick
        // mouseover, mouseout, mousemove
        // keypress, keydown, keyup
        // mousedown, mouseup
        // load : 페이지가 다 그려진 후
        window.onload = function() {
            let menus = [
                "사과", "오렌지", "바나나", "망고", "복숭아", "멜론", "키위"
            ]
            let   html = "<ul>"
            for (let i = 0; i < menus.length; i++) {
                const item = menus[i];
                html       += "<li>"
                html       += '<a href="">' + item + "</a>"
                html       += "</li>"
            }
            html += "</ul>"

            const divEl = document.getElementById("output");
            divEl.innerHTML = html
        }