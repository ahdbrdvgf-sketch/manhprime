// Mo khoa CamScanner VIP
let body = $response.body;
if (body) {
  try {
    let obj = JSON.parse(body);
    if (obj && obj.data) {
      obj.data.psnl_vip_property = {
        renew_method: "appstore",
        initial_tm: "1767225600",
        svip: 1,
        auto_renewal: true,
        ms_first_pay: 0,
        pending: 0,
        group2_paid: 0,
        inherited_flag: 0,
        nxt_renew_tm: "4102444799",
        level_info: { level: 1, days: 9999, end_days: 9999 },
        group1_paid: 1,
        ys_first_pay: 0,
        renew_type: "year",
        expiry: 4102444799,
        grade: 2,
        last_payment_method: "appstore",
        product_id: "com.intsig.camscanner.premiums.oneyear.autorenewable.free.test1"
      };
      obj.data.fax_balance = "99999";
      obj.data.used_points = "0";
      obj.data.points = "99999";
      obj.data.pdfword_balance = "99999";
      obj.data.bookmode_balance = 99999;
      obj.data.immt_expy_points = "0";
      obj.data.ocr_balance = 99999;
      obj.data.no_login_ocr_balance = "99999";
      body = JSON.stringify(obj);
    }
  } catch (e) {}
}
$done({ body });
