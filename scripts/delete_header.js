// Xoa header cache de buoc ung dung nhan phan hoi moi
const modifiedHeaders = $request.headers;
delete modifiedHeaders["X-RevenueCat-ETag"];
delete modifiedHeaders["x-revenuecat-etag"];
delete modifiedHeaders["If-None-Match"];
delete modifiedHeaders["if-none-match"];
$done({ headers: modifiedHeaders });
