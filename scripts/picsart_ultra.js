// Mo khoa Picsart Ultra / Gold
let body = $response.body;
if (body) {
  try {
    let obj = JSON.parse(body);
    obj.response = [
      {
        status: "SUBSCRIPTION_PURCHASED",
        order_id: "manhprime_picsart_001",
        original_order_id: "manhprime_picsart_001",
        is_trial: false,
        plan_meta: {
          storage_limit_in_mb: 102400,
          frequency: "yearly",
          scope_id: "full",
          id: "com.picsart.editor.subscription_yearly_ultra",
          product_id: "subscription_yearly_ultra",
          level: 2000,
          auto_renew_product_id: "com.picsart.editor.subscription_yearly_ultra",
          type: "renewable",
          tier_id: "gold_old",
          permissions: ["premium_tools_standard", "premium_tools_ai"]
        },
        limitation: { max_count: 10, limits_exceeded: false },
        reason: "ok",
        subscription_id: "com.picsart.editor.subscription_yearly_ultra",
        is_eligible_for_introductory: false,
        purchase_date: 1767225600000,
        expire_date: 4102444799000
      }
    ];
    body = JSON.stringify(obj);
  } catch (e) {}
}
$done({ body });
