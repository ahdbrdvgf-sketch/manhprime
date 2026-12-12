// Mo khoa Duolingo Super
let body = $response.body;
if (body) {
  try {
    let obj = JSON.parse(body);
    const patchUser = (u) => {
      if (!u || typeof u !== "object") return;
      u.hasPlus = true;
      u.health = u.health || {};
      u.health.unlimitedHeartsAvailable = true;
      u.health.hearts = 5;
      u.health.maxHearts = 5;
      u.trackingProperties = u.trackingProperties || {};
      u.trackingProperties.has_item_immersive_subscription = true;
      u.trackingProperties.has_item_premium_subscription = true;
      u.shopItems = u.shopItems || [];
      const hasSub = u.shopItems.some(i => i.id === "immersive_subscription");
      if (!hasSub) {
        u.shopItems.push({
          id: "immersive_subscription",
          purchaseDate: 1767225600,
          purchasePrice: 0,
          subscriptionInfo: {
            expectedExpiration: 4102444799,
            productId: "com.duolingo.DuolingoMobile.subscription.GradedMonthly",
            renewer: "APPLE",
            renewing: true,
            tier: "twelve_month",
            type: "immersive"
          }
        });
      }
    };

    if (Array.isArray(obj.responses)) {
      obj.responses.forEach(r => {
        if (r && r.body) {
          try {
            let inner = JSON.parse(r.body);
            patchUser(inner);
            r.body = JSON.stringify(inner);
          } catch (e) {}
        }
      });
    } else {
      patchUser(obj);
    }
    body = JSON.stringify(obj);
  } catch (e) {}
}
$done({ body });
