// Mo khoa ELSA Speak Pro
let body = $response.body;
if (body) {
  try {
    let obj = JSON.parse(body);
    obj.subscriptions = [
      {
        expire_at: "20991231",
        subscription: "elsa_pro_lifetime",
        days_to_end: 9999,
        created_at: "20260101"
      }
    ];
    obj.is_pro = true;
    body = JSON.stringify(obj);
  } catch (e) {}
}
$done({ body });
