package com.example.HoangNgocThe_2123110488.Controller;

import com.example.HoangNgocThe_2123110488.dto.CartDto;
import com.example.HoangNgocThe_2123110488.dto.MomoIpnRequest;
import com.example.HoangNgocThe_2123110488.service.CartService;
import com.example.HoangNgocThe_2123110488.service.MomoService;
import com.example.HoangNgocThe_2123110488.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import javax.xml.bind.DatatypeConverter;
import java.util.Base64;
import java.util.Map;

@RestController
@RequestMapping("/api/payment")
@RequiredArgsConstructor // <-- SỬA LỖI 1: Để Lombok tự tạo constructor
public class PaymentController {

    // SỬA LỖI 1: Thêm "final" để @RequiredArgsConstructor hoạt động
    private final OrderService orderService;
    private final CartService cartService;
    private final MomoService momoService; // <-- SỬA LỖI 1: Thêm MomoService

    @Value("${momo.accessKey}")
    private String accessKey;

    @Value("${momo.secretKey}")
    private String secretKey;

    // SỬA LỖI 1: Xóa constructor thủ công bị sai

    // Trong file: PaymentController.java

    @PostMapping("/create-momo-payment")
    public ResponseEntity<?> createMomoPayment(Authentication authentication) {
        try {
            String username = authentication.getName();
            System.out.println("1. Bắt đầu tạo thanh toán MoMo cho user: " + username);

            // --- LẤY THÔNG TIN CẦN THIẾT ---
            CartDto cart = cartService.getCartByUsername(username);
            if (cart == null || cart.getCartItems().isEmpty()) {
                System.err.println("Lỗi: Giỏ hàng trống hoặc không tồn tại.");
                return ResponseEntity.badRequest().body(Map.of("error", "Giỏ hàng của bạn đang trống."));
            }
            System.out.println("2. Đã lấy giỏ hàng thành công. Tổng tiền: " + cart.getTotalPrice());

            long amount = cart.getTotalPrice().longValue();
            String orderId = "ORDER" + System.currentTimeMillis(); // Mã đơn hàng duy nhất cho MoMo

            // --- BƯỚC QUAN TRỌNG NHẤT: TẠO ĐƠN HÀNG PENDING TRƯỚC ---
            System.out.println("3. Chuẩn bị tạo đơn hàng PENDING trong DB với MoMo Order ID: " + orderId);
            try {
                // GỌI HÀM LƯU ĐƠN HÀNG VÀO DB
                orderService.createPendingOrderFromCart(username, orderId);
                System.out.println("4. ĐÃ LƯU ĐƠN HÀNG PENDING VÀO DATABASE THÀNH CÔNG!");
            } catch (Exception e) {
                System.err.println("!!! LỖI NGHIÊM TRỌNG KHI TẠO ĐƠN HÀNG PENDING !!!");
                e.printStackTrace(); // In ra lỗi chi tiết
                return ResponseEntity.status(500)
                        .body(Map.of("error", "Không thể tạo đơn hàng trong hệ thống. Vui lòng thử lại."));
            }

            // --- CHỈ KHI TẠO ĐƠN HÀNG PENDING THÀNH CÔNG MỚI TIẾP TỤC ---
            System.out.println("5. Chuẩn bị gọi MoMo Service để lấy payUrl.");
            String payUrl = momoService.createPayment(amount, orderId, username);
            System.out.println("6. Đã nhận payUrl từ MoMo. Gửi về cho frontend.");

            return ResponseEntity.ok(Map.of("payUrl", payUrl));

        } catch (Exception e) {
            System.err.println("!!! LỖI NGOẠI LỆ TRONG QUÁ TRÌNH createMomoPayment !!!");
            e.printStackTrace();
            return ResponseEntity.status(500).body(Map.of("error", "Lỗi máy chủ nội bộ không xác định."));
        }
    }

    @PostMapping("/momo-ipn")
    public ResponseEntity<Void> handleMomoIpn(@RequestBody MomoIpnRequest requestBody) {
        System.out.println("====== MOMO IPN RECEIVED ======");
        System.out.println("Order ID from MoMo: " + requestBody.getOrderId());
        System.out.println("Result Code: " + requestBody.getResultCode());

        // BƯỚC 1: XÁC THỰC CHỮ KÝ (Giữ nguyên logic của bạn vì nó đã đúng)
        String rawHash = "accessKey=" + accessKey + "&amount=" + requestBody.getAmount() + "&extraData="
                + requestBody.getExtraData() + "&message=" + requestBody.getMessage() + "&orderId="
                + requestBody.getOrderId() + "&orderInfo=" + requestBody.getOrderInfo() + "&orderType="
                + requestBody.getOrderType() + "&partnerCode=" + requestBody.getPartnerCode() + "&payType="
                + requestBody.getPayType() + "&requestId=" + requestBody.getRequestId() + "&responseTime="
                + requestBody.getResponseTime() + "&resultCode=" + requestBody.getResultCode() + "&transId="
                + requestBody.getTransId();

        try {
            String mySignature = generateHmacSHA256(rawHash, secretKey);
            if (!mySignature.equals(requestBody.getSignature())) {
                System.err.println("SIGNATURE MISMATCH!");
                return ResponseEntity.badRequest().build();
            }
        } catch (Exception e) {
            System.err.println("Error generating signature: " + e.getMessage());
            return ResponseEntity.badRequest().build();
        }

        // BƯỚC 2: XỬ LÝ LOGIC KINH DOANH
        if (requestBody.getResultCode() == 0) {
            System.out.println("Payment successful for MoMo orderId: " + requestBody.getOrderId());

            try {
                // SỬA LỖI 3: Giải mã extraData để lấy lại username
                String extraData = new String(Base64.getDecoder().decode(requestBody.getExtraData()));
                // Giả định extraData chỉ chứa username
                String username = extraData;

                System.out.println("Processing for user: " + username);

                // SỬA LỖI 2: THỰC THI LOGIC, KHÔNG CÒN LÀ COMMENT NỮA
                // 1. Gọi OrderService để tạo đơn hàng từ giỏ hàng và lưu vào DB
                orderService.createOrderFromCart(username);

                // 2. Gọi CartService để xóa giỏ hàng
                cartService.clearCart(username);

                System.out.println("Order created and cart cleared successfully for user: " + username);

            } catch (Exception e) {
                System.err.println("Error processing business logic for MoMo orderId " + requestBody.getOrderId() + ": "
                        + e.getMessage());
                return ResponseEntity.internalServerError().build();
            }

        } else {
            System.out.println("Payment failed for MoMo orderId: " + requestBody.getOrderId());
            // (Tùy chọn) Xử lý logic khi thanh toán thất bại, ví dụ cập nhật trạng thái đơn
            // hàng PENDING thành FAILED
        }

        return ResponseEntity.noContent().build();
    }

    private String generateHmacSHA256(String data, String key) throws Exception {
        Mac sha256_HMAC = Mac.getInstance("HmacSHA256");
        SecretKeySpec secret_key = new SecretKeySpec(key.getBytes("UTF-8"), "HmacSHA256");
        sha256_HMAC.init(secret_key);
        byte[] hash = sha256_HMAC.doFinal(data.getBytes("UTF-8"));
        return DatatypeConverter.printHexBinary(hash).toLowerCase();
    }
}