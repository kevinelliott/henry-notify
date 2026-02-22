import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ key: string }> }
) {
  const { key } = await params;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "https://henry-notify.vercel.app";

  const widgetJs = `
(function() {
  var WIDGET_KEY = "${key.replace(/"/g, '\\"')}";
  var APP_URL = "${appUrl.replace(/"/g, '\\"')}";
  var script = document.currentScript;
  var userId = (script && script.getAttribute("data-user-id")) || "anonymous";
  var badgeColor = (script && script.getAttribute("data-color")) || "#6366f1";
  var position = (script && script.getAttribute("data-position")) || "bottom-right";

  function buildStyles() {
    var pos = {};
    if (position === "bottom-right") { pos = "bottom:20px;right:20px"; }
    else if (position === "bottom-left") { pos = "bottom:20px;left:20px"; }
    else if (position === "top-right") { pos = "top:20px;right:20px"; }
    else { pos = "top:20px;left:20px"; }
    return pos;
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  }

  function categoryEmoji(cat) {
    var map = { "new-feature": "🆕", "bug-fix": "🐛", "maintenance": "🚧", "update": "🔧" };
    return map[cat] || "📢";
  }

  function timeAgo(dateStr) {
    var d = new Date(dateStr);
    var diff = Math.floor((Date.now() - d.getTime()) / 1000);
    if (diff < 60) return "just now";
    if (diff < 3600) return Math.floor(diff/60) + "m ago";
    if (diff < 86400) return Math.floor(diff/3600) + "h ago";
    return Math.floor(diff/86400) + "d ago";
  }

  var wrapper, panel, isOpen = false;

  function createWidget(unreadCount) {
    var posStyle = "bottom:20px;right:20px";
    if (position === "bottom-left") posStyle = "bottom:20px;left:20px";
    if (position === "top-right") posStyle = "top:20px;right:20px";
    if (position === "top-left") posStyle = "top:20px;left:20px";

    wrapper = document.createElement("div");
    wrapper.id = "hn-widget-wrapper";
    wrapper.style.cssText = "position:fixed;" + posStyle + ";z-index:2147483647;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif";

    var btn = document.createElement("button");
    btn.id = "hn-bell-btn";
    btn.style.cssText = "position:relative;width:44px;height:44px;border-radius:50%;background:white;border:none;box-shadow:0 2px 12px rgba(0,0,0,.15);cursor:pointer;font-size:20px;display:flex;align-items:center;justify-content:center;transition:transform .2s";
    btn.innerHTML = "\\uD83D\\uDD14";

    if (unreadCount > 0) {
      var badge = document.createElement("span");
      badge.id = "hn-badge";
      badge.style.cssText = "position:absolute;top:-4px;right:-4px;background:" + badgeColor + ";color:white;border-radius:50%;min-width:18px;height:18px;font-size:11px;font-weight:600;display:flex;align-items:center;justify-content:center;padding:0 4px";
      badge.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
      btn.appendChild(badge);
    }

    panel = document.createElement("div");
    panel.id = "hn-panel";
    panel.style.cssText = "display:none;position:absolute;bottom:54px;right:0;width:340px;max-height:480px;background:white;border-radius:12px;box-shadow:0 8px 30px rgba(0,0,0,.15);overflow:hidden;flex-direction:column";

    var panelHeader = document.createElement("div");
    panelHeader.style.cssText = "padding:16px;border-bottom:1px solid #f0f0f0;display:flex;align-items:center;justify-content:space-between";
    panelHeader.innerHTML = "<span style=\\"font-weight:600;font-size:15px\\">What\\'s New</span><button onclick=\\"document.getElementById(\\'hn-panel\\').style.display=\\'none\\";isOpen=false\\" style=\\"background:none;border:none;cursor:pointer;font-size:18px;color:#999\\">&times;</button>";

    var panelBody = document.createElement("div");
    panelBody.id = "hn-panel-body";
    panelBody.style.cssText = "overflow-y:auto;max-height:400px;padding:8px";
    panelBody.innerHTML = "<div style=\\"padding:20px;text-align:center;color:#999\\">Loading...</div>";

    panel.appendChild(panelHeader);
    panel.appendChild(panelBody);
    wrapper.appendChild(btn);
    wrapper.appendChild(panel);
    document.body.appendChild(wrapper);

    btn.addEventListener("mouseenter", function() { btn.style.transform = "scale(1.1)"; });
    btn.addEventListener("mouseleave", function() { btn.style.transform = "scale(1)"; });

    btn.addEventListener("click", function() {
      isOpen = !isOpen;
      panel.style.display = isOpen ? "flex" : "none";
      if (isOpen) loadAnnouncements();
    });

    document.addEventListener("click", function(e) {
      if (isOpen && wrapper && !wrapper.contains(e.target)) {
        isOpen = false;
        panel.style.display = "none";
      }
    });
  }

  function loadAnnouncements() {
    fetch(APP_URL + "/api/widget/" + WIDGET_KEY + "/announcements?userId=" + encodeURIComponent(userId))
      .then(function(r) { return r.json(); })
      .then(function(data) {
        var items = data.announcements || [];
        var body = document.getElementById("hn-panel-body");
        if (!body) return;
        if (!items.length) {
          body.innerHTML = "<div style=\\"padding:24px;text-align:center;color:#999\\">No announcements yet.</div>";
          return;
        }
        var html = "";
        var unreadIds = [];
        items.forEach(function(item) {
          if (!item.isRead) unreadIds.push(item.id);
          var dot = item.isRead ? "" : "<span style=\\"width:8px;height:8px;background:" + badgeColor + ";border-radius:50%;display:inline-block;margin-right:6px\\"></span>";
          html += "<div style=\\"padding:12px;border-radius:8px;margin-bottom:4px;background:" + (item.isRead ? "transparent" : "#f8f7ff") + ";border:1px solid " + (item.isRead ? "transparent" : "#e8e4ff") + "\\">";
          html += "<div style=\\"display:flex;align-items:center;margin-bottom:6px\\">" + dot + categoryEmoji(item.category) + " <span style=\\"margin-left:6px;font-weight:600;font-size:14px\\">" + escapeHtml(item.title) + "</span></div>";
          html += "<p style=\\"font-size:13px;color:#555;margin:0 0 6px;line-height:1.5\\">" + escapeHtml(item.body.slice(0, 200)) + (item.body.length > 200 ? "..." : "") + "</p>";
          html += "<span style=\\"font-size:11px;color:#999\\">" + timeAgo(item.published_at) + "</span>";
          html += "</div>";
        });
        body.innerHTML = html;
        if (unreadIds.length) {
          fetch(APP_URL + "/api/widget/" + WIDGET_KEY + "/read", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ userId: userId, announcementIds: unreadIds })
          }).then(function() {
            var badge = document.getElementById("hn-badge");
            if (badge) badge.remove();
          });
        }
      })
      .catch(function() {
        var body = document.getElementById("hn-panel-body");
        if (body) body.innerHTML = "<div style=\\"padding:24px;text-align:center;color:#999\\">Failed to load.</div>";
      });
  }

  fetch(APP_URL + "/api/widget/" + WIDGET_KEY + "/unread?userId=" + encodeURIComponent(userId))
    .then(function(r) { return r.json(); })
    .then(function(data) { createWidget(data.count || 0); })
    .catch(function() { createWidget(0); });
})();
`;

  return new NextResponse(widgetJs, {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-cache, no-store, must-revalidate",
    },
  });
}
