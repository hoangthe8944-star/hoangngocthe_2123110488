package com.example.HoangNgocThe_2123110488.service;

import com.example.HoangNgocThe_2123110488.util.HmacUtils; // Một lớp tiện ích chúng ta sẽ tạo
import com.google.gson.Gson;
import com.google.gson.JsonObject;
import lombok.RequiredArgsConstructor;
import okhttp3.*;

import java.util.Base64;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class MomoService {

    @Value("${momo.partnerCode}")
    private String partnerCode;
    @Value("${momo.accessKey}")
    private String accessKey;
    @Value("${momo.secretKey}")
    private String secretKey;
    @Value("${momo.endpoint}")
    private String endpoint;
    @Value("${momo.redirectUrl}")
    private String redirectUrl;
    @Value("${momo.ipnUrl}")
    private String ipnUrl;

    public String createPayment(long amount, String orderId, String username) throws Exception {
        String requestId = String.valueOf(System.currentTimeMillis());
        String orderInfo = "thanh toan don hang " + orderId;
        String requestType = "captureWallet";
        String extraData = Base64.getEncoder().encodeToString(username.getBytes());

        String rawSignature = "accessKey=" + accessKey +
                "&amount=" + amount +
                "&extraData=" + extraData +
                "&ipnUrl=" + ipnUrl +
                "&orderId=" + orderId +
                "&orderInfo=" + orderInfo +
                "&partnerCode=" + partnerCode +
                "&redirectUrl=" + redirectUrl +
                "&requestId=" + requestId +
                "&requestType=" + requestType;

        String signature = HmacUtils.signHmacSHA256(rawSignature, secretKey);
        // === THÊM LOG ĐỂ DEBUG ===
        System.out.println("--- MOMO DEBUG ---");
        System.out.println("Partner Code: " + partnerCode);
        System.out.println("Access Key: " + accessKey);
        System.out.println("Raw Signature String: " + rawSignature);
        System.out.println("Secret Key Used: " + secretKey);
        System.out.println("Generated Signature: " + signature);

        JsonObject json = new JsonObject();
        json.addProperty("partnerCode", partnerCode);
        json.addProperty("requestId", requestId);
        json.addProperty("amount", amount);
        json.addProperty("orderId", orderId);
        json.addProperty("orderInfo", orderInfo);
        json.addProperty("redirectUrl", redirectUrl);
        json.addProperty("ipnUrl", ipnUrl);
        json.addProperty("requestType", requestType);
        json.addProperty("extraData", extraData);
        json.addProperty("lang", "vi");
        json.addProperty("signature", signature);

        OkHttpClient client = new OkHttpClient();
        MediaType mediaType = MediaType.get("application/json; charset=utf-8");
        RequestBody body = RequestBody.create(json.toString(), mediaType);
        Request request = new Request.Builder().url(endpoint).post(body).build();

        try (Response response = client.newCall(request).execute()) {
            String responseBody = response.body().string();
            JsonObject result = new Gson().fromJson(responseBody, JsonObject.class);
            if (result.get("resultCode").getAsInt() != 0) {
                throw new RuntimeException("Tạo thanh toán MoMo thất bại: " + result.get("message").getAsString());
            }
            return result.get("payUrl").getAsString();
        }
    }
}