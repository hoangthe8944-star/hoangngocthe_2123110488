package com.example.HoangNgocThe_2123110488.dto; // Hoặc package DTO của bạn

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MomoIpnRequest {
    private String partnerCode;
    private String orderId;
    private String requestId;
    private Long amount;
    private String orderInfo;
    private String orderType;
    private Long transId;
    private Integer resultCode; // resultCode là số nguyên
    private String message;
    private String payType;
    private Long responseTime;
    private String extraData;
    private String signature;
}