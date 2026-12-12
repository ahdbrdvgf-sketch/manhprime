// Mo khoa Locket Gold qua RevenueCat
const ua = ($request.headers["User-Agent"] || $request.headers["user-agent"] || "").toLowerCase();
let body = $response.body;

if (body) {
  try {
    let obj = JSON.parse(body);
    if (ua.includes("locket") || (obj && obj.subscriber)) {
      const subData = {
        is_sandbox: false,
        ownership_type: "PURCHASED",
        billing_issues_detected_at: null,
        period_type: "normal",
        expires_date: "2099-12-31T23:59:59Z",
        grace_period_expires_date: null,
        unsubscribe_detected_at: null,
        original_purchase_date: "2026-01-01T00:00:00Z",
        purchase_date: "2026-01-01T00:00:00Z",
        store: "app_store"
      };
      const entData = {
        grace_period_expires_date: null,
        purchase_date: "2026-01-01T00:00:00Z",
        product_identifier: "com.locket.Locket.Gold",
        expires_date: "2099-12-31T23:59:59Z"
      };

      obj.subscriber = obj.subscriber || {};
      obj.subscriber.subscriptions = obj.subscriber.subscriptions || {};
      obj.subscriber.entitlements = obj.subscriber.entitlements || {};

      obj.subscriber.subscriptions["com.locket.Locket.Gold"] = subData;
      obj.subscriber.subscriptions["locket_1600_1y"] = subData;
      obj.subscriber.entitlements["Gold"] = entData;
      obj.subscriber.entitlements["pro"] = entData;
      obj.Attention = "manhprime local module";

      body = JSON.stringify(obj);
    }
  } catch (e) {}
}
$done({ body });
