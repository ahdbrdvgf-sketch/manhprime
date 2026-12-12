// Mo khoa Truecaller Pro / Gold
let body = $response.body;
if (body) {
  try {
    let obj = JSON.parse(body);
    obj.tier = {
      id: "gold",
      feature: [
        { id: "spam_blocking", rank: 1, status: "Included" },
        { id: "caller_id", rank: 2, status: "Included" },
        { id: "no_ads", rank: 3, status: "Included" },
        { id: "call_alert", rank: 4, status: "Included" },
        { id: "gold_caller_id", rank: 5, status: "Included" },
        { id: "premium_badge", rank: 6, status: "Included" },
        { id: "who_viewed_my_profile", rank: 7, status: "Included" },
        { id: "incognito_mode", rank: 8, status: "Included" }
      ]
    };
    obj.isExpired = false;
    obj.isGracePeriodExpired = false;
    obj.expirationDate = "2099-12-31T23:59:59Z";
    obj.inAppPurchaseAllowed = true;
    body = JSON.stringify(obj);
  } catch (e) {}
}
$done({ body });
