/*!
 * ygo-wiki-autolink — ページの中の《カード名》を、遊戯王カードWiki へのリンクにする
 * https://github.com/10rakluck/ygo-dic/tree/main/autolink  (MIT License)
 *
 * 使い方: <script src="https://cdn.jsdelivr.net/gh/10rakluck/ygo-dic@main/autolink/ygo-wiki-autolink.min.js" defer></script>
 * 範囲を絞るとき: data-target=".entry-content"（CSS セレクター。省略すると body 全体）
 */
(function () {
  "use strict"

  var WIKI = "https://yugioh-wiki.net/?"
  var CARD = /《([^《》\n]{1,80})》/g
  var SKIP = /^(A|CODE|PRE|SCRIPT|STYLE|TEXTAREA|NOSCRIPT|SELECT|OPTION|BUTTON|SVG|H1|H2|H3|H4|H5|H6)$/
  var UNRESERVED = /[A-Za-z0-9\-_.~]/
  var script = document.currentScript
  var table

  // Wiki（PukiWiki）は EUC-JP なので、ページ名を EUC-JP でパーセントエンコードする。
  // ブラウザには EUC-JP のエンコーダーがないので、デコーダーで全文字を読んで逆引き表を作る
  function eucTable() {
    if (table) return table
    table = new Map()
    var dec = new TextDecoder("euc-jp", { fatal: true })
    function add(bytes) {
      var ch
      try {
        ch = dec.decode(Uint8Array.from(bytes))
      } catch (e) {
        return
      }
      if (ch && !table.has(ch)) table.set(ch, bytes)
    }
    for (var hi = 0xa1; hi <= 0xfe; hi++) for (var lo = 0xa1; lo <= 0xfe; lo++) add([hi, lo])
    for (var k = 0xa1; k <= 0xdf; k++) add([0x8e, k])
    return table
  }

  // EUC-JP にない文字が入っていたら null
  function encode(text) {
    var map = eucTable()
    var out = ""
    for (var ch of text) {
      var code = ch.codePointAt(0)
      if (code < 0x80) {
        out += UNRESERVED.test(ch) ? ch : "%" + code.toString(16).toUpperCase().padStart(2, "0")
        continue
      }
      var bytes = map.get(ch)
      if (!bytes) return null
      for (var i = 0; i < bytes.length; i++) out += "%" + bytes[i].toString(16).toUpperCase()
    }
    return out
  }

  function skipped(node, root) {
    for (var el = node.parentNode; el && el !== root.parentNode; el = el.parentNode) {
      if (el.nodeType !== 1) continue
      if (SKIP.test(el.nodeName.toUpperCase()) || el.isContentEditable) return true
    }
    return false
  }

  // テキスト1つを「文字・リンク・文字…」に分ける。リンクがなければ null
  function linkify(textNode) {
    var text = textNode.nodeValue
    var frag = document.createDocumentFragment()
    var last = 0
    var found = false
    CARD.lastIndex = 0
    for (var m; (m = CARD.exec(text)); ) {
      var name = m[1].trim()
      var encoded = name && encode("《" + name + "》")
      if (!encoded) continue
      found = true
      frag.appendChild(document.createTextNode(text.slice(last, m.index + 1)))
      var a = document.createElement("a")
      a.href = WIKI + encoded
      a.className = "ygo-wiki-link"
      a.target = "_blank"
      a.rel = "noopener noreferrer"
      a.textContent = m[1]
      frag.appendChild(a)
      last = m.index + m[0].length - 1
    }
    if (!found) return null
    frag.appendChild(document.createTextNode(text.slice(last)))
    return frag
  }

  function run(root) {
    root = root || document.body
    if (!root) return
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    var targets = []
    for (var n; (n = walker.nextNode()); ) {
      if (n.nodeValue.indexOf("《") !== -1 && !skipped(n, root)) targets.push(n)
    }
    targets.forEach(function (t) {
      var frag = linkify(t)
      if (frag) t.parentNode.replaceChild(frag, t)
    })
  }

  function start() {
    var sel = script && script.getAttribute("data-target")
    var roots = sel ? document.querySelectorAll(sel) : [document.body]
    Array.prototype.forEach.call(roots, function (r) {
      run(r)
    })
  }

  window.YgoWikiAutolink = { run: run, encode: encode }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start)
  else start()
})()
